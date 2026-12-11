// Asset: broken_missile_drone | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Grounded downed tactical missile drone with hollow salvage bay, hinged dorsal hatch, sheared wing stub, and optional debris cluster.
export const meta = {
  id: 'broken_missile_drone',
  name: 'Broken Missile Drone',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.88,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'salvage_prop', 'destructible_debris', 'customizable_colorway'],
  sceneTags: ['debris', 'drone', 'missile', 'wreckage', 'tactical', 'salvage', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow avionics and payload bay for salvageable cores or pickups',
    top_stack: 'Top center of hinged dorsal hatch for beacons or small props',
    slot_1: 'Damaged nose seeker mount for smoke or spark status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_tactical',
      options: ['olive_tactical', 'desert_sand', 'hazard_rescue']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fuselageLength: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 1.05,
      max: 1.55,
      step: 0.05
    },
    hasBrokenWingDebris: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Downed Tactical Drone',
      values: { colorway: 'olive_tactical', accentColor: '', fuselageLength: 1.28, hasBrokenWingDebris: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Stripped Compact Hull',
      values: { colorway: 'desert_sand', accentColor: '', fuselageLength: 1.05, hasBrokenWingDebris: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Wrecked Ordnance',
      values: { colorway: 'hazard_rescue', accentColor: '', fuselageLength: 1.55, hasBrokenWingDebris: true, openAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Fault Beacon',
      values: { colorway: 'olive_tactical', accentColor: '#FF3B6B', fuselageLength: 1.30, hasBrokenWingDebris: true, openAmount: 0.60, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Long-Range Desert Frame',
      values: { colorway: 'desert_sand', accentColor: '#00E5FF', fuselageLength: 1.45, hasBrokenWingDebris: false, openAmount: 0.25, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cracked_ammo_crate',
    'burnt_radar_dish',
    'shattered_concrete_barrier',
    'salvage_battery_pack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_tactical', 'desert_sand', 'hazard_rescue'], 'olive_tactical');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fuselageLength = clamp(options.fuselageLength, 1.05, 1.55, 1.28);
  const hasBrokenWingDebris = options.hasBrokenWingDebris !== undefined ? Boolean(options.hasBrokenWingDebris) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, fuselageLength, hasBrokenWingDebris, openAmount, nightMode, scale: scaleVal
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
    olive_tactical: { hull: '#5A6B4E', trim: '#3D444E', metal: '#B4C0CC', dark: '#2C313A', brass: '#D4A24C', cable: '#C93B4B', soil: '#5B564E', glow: '#FF6B2C', glass: '#58BCE8' },
    desert_sand:    { hull: '#C7AE83', trim: '#544B41', metal: '#BCC4CC', dark: '#353438', brass: '#D8A852', cable: '#2F6FD6', soil: '#7A6B55', glow: '#FF9E2C', glass: '#68C4E6' },
    hazard_rescue:  { hull: '#D97A2B', trim: '#363D47', metal: '#C0CBD6', dark: '#292E36', brass: '#E2B44C', cable: '#E63946', soil: '#524E4B', glow: '#00E5FF', glass: '#7AD4F5' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_tactical;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalL = fuselageLength * S;
  const midL = totalL * 0.44;
  const noseL = totalL * 0.30;
  const tailL = totalL * 0.26;
  const hullW = 0.34 * S;
  const hullH = 0.26 * S;
  const bermH = 0.072 * S;
  const bodyY = bermH + hullH * 0.5 + 0.075 * S;
  const lidThick = 0.036 * S;
  const lidHingeY = bodyY + hullH * 0.5;
  const lidHingeZ = -midL * 0.46;
  const noseStartZ = midL * 0.5 - 0.014 * S;
  const noseTipZ = noseStartZ + noseL;
  const tailStartZ = -midL * 0.5 + 0.014 * S;
  const tailEndZ = tailStartZ - tailL;
  const wingSpanL = 0.56 * S;
  const wingChord = 0.28 * S;
  const rNose = hullW * 0.46;
  const rNozzle = 0.078 * S;
  const rCore = 0.044 * S;
  const rRivet = 0.010 * S;

  const L = strictLayout({
    S, totalL, midL, noseL, tailL, hullW, hullH, bermH, bodyY,
    lidThick, lidHingeY, lidHingeZ, noseStartZ, noseTipZ,
    tailStartZ, tailEndZ, wingSpanL, wingChord,
    rNose, rNozzle, rCore, rRivet, hasBrokenWingDebris
  });

  const matHull = makeMat('mat_drone_hull', 'primary_surface', {
    color: pal.hull,
    roughness: roleProfile.roughnessLadder.primary || 0.48,
    metalness: 0.08,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_drone_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.64,
    metalness: 0.14,
    weathering: 'subtle'
  });
  const matMetal = makeMat('mat_drone_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matDark = makeMat('mat_drone_dark', 'metal_hardware', {
    color: pal.dark,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.82
  });
  const matBrass = makeMat('mat_drone_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matCable = makeMat('mat_drone_cable', 'cloth_accent', {
    color: pal.cable,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSoil = makeMat('mat_impact_soil', 'stone_mineral', {
    color: pal.soil,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matGlass = makeMat('mat_seeker_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.18,
    transparent: true,
    opacity: 0.74,
    depthWrite: false
  });
  const matEmissive = makeMat('mat_drone_emissive', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_tactical;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_drone_hull) matByName.mat_drone_hull.color.set(p.hull);
    if (matByName.mat_drone_trim) matByName.mat_drone_trim.color.set(p.trim);
    if (matByName.mat_drone_metal) matByName.mat_drone_metal.color.set(p.metal);
    if (matByName.mat_drone_dark) matByName.mat_drone_dark.color.set(p.dark);
    if (matByName.mat_drone_brass) matByName.mat_drone_brass.color.set(p.brass);
    if (matByName.mat_drone_cable) matByName.mat_drone_cable.color.set(p.cable);
    if (matByName.mat_impact_soil) matByName.mat_impact_soil.color.set(p.soil);
    if (matByName.mat_seeker_glass) matByName.mat_seeker_glass.color.set(p.glass);
    if (matByName.mat_drone_emissive) {
      matByName.mat_drone_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_drone_emissive, gHex, 0.22);
      setNightEmissive(matByName.mat_drone_emissive, gHex, 1.45);
    }
  });

  // 1. Scorched Impact Ground Berm (flat bottom at y = 0)
  const bermGeo = makeRoundedBox(L.hullW * 2.55, L.bermH, L.totalL * 0.92, 0.032 * S, 2, 2.35, 0.84);
  const bermMesh = markNamedPart(makeMesh('impact_ground_berm', bermGeo, matSoil));
  bermMesh.position.set(0, L.bermH * 0.5, 0);
  animGroup.add(bermMesh);
  bermGeo.dispose();

  const skidBarGeo = makeRoundedBox(0.032 * S, 0.026 * S, L.midL * 0.96, 0.008 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const skidX = sx * (L.hullW * 0.44);
    const skidBar = makeMesh(`landing_skid_${sx > 0 ? 'l' : 'r'}`, skidBarGeo, matDark);
    skidBar.position.set(skidX, L.bermH * 0.86, 0.01 * S);
    skidBar.rotation.z = sx * (sx < 0 ? 0.14 : -0.04);
    animGroup.add(skidBar);

    for (const [si, sz] of [[1, L.midL * 0.30], [2, -L.midL * 0.30]]) {
      makeStrutBetween(
        `skid_strut_${sx > 0 ? 'l' : 'r'}_${si}`,
        [skidX, L.bermH * 0.86, sz],
        [sx * (L.hullW * 0.32), L.bodyY - L.hullH * 0.42, sz * 0.90],
        0.014 * S,
        matMetal,
        { embed: 0.016 * S, parent: animGroup }
      );
    }
  }
  skidBarGeo.dispose();

  // 2. Main Hollow Fuselage Bay (upward-opening cavity for salvage electronics)
  const bayGeo = makeRecessedPanel(L.hullW, L.hullH, L.midL, 0.042 * S, L.hullH * 0.68, 0.018 * S, { upAxis: '+y' });
  const bayMesh = markNamedPart(makeMesh('drone_fuselage_bay', bayGeo, matHull));
  bayMesh.position.set(0, L.bodyY, 0);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  // Armored lower belly intake scoop
  const intakeGeo = makeRecessedPanel(L.hullW * 0.56, 0.082 * S, L.midL * 0.44, 0.018 * S, 0.045 * S, 0.010 * S, { upAxis: '+z' });
  const intakeMesh = markNamedPart(makeMesh('ventral_intake_scoop', intakeGeo, matTrim));
  intakeMesh.position.set(0, L.bodyY - L.hullH * 0.48, L.midL * 0.14);
  animGroup.add(intakeMesh);
  intakeGeo.dispose();

  // Side armor strakes & chunky corner rivets
  const strakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.hullH * 0.46, L.midL * 0.86, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const strake = makeMesh(`fuselage_strake_${sx > 0 ? 'l' : 'r'}`, strakeGeo, matTrim);
    strake.position.set(sx * (L.hullW * 0.5 + 0.008 * S), L.bodyY - 0.015 * S, 0);
    animGroup.add(strake);

    for (const [ri, rz] of [[1, -L.midL * 0.34], [2, 0], [3, L.midL * 0.34]]) {
      const rv = makeMesh(`hull_rivet_${sx > 0 ? 'l' : 'r'}_${ri}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.hullW * 0.5 + 0.024 * S), L.bodyY + 0.012 * S, rz);
      animGroup.add(rv);
    }
  }
  strakeGeo.dispose();

  // 3. Forward Ogive Nosecone, Seeker Collar, Cracked Lens & Pitot Probe (+Z)
  const noseGeo = makeLatheProfile([
    [0, 0],
    [L.rNose * 1.02, 0],
    [L.rNose * 0.98, L.noseL * 0.28],
    [L.rNose * 0.78, L.noseL * 0.62],
    [L.rNose * 0.44, L.noseL * 0.86],
    [L.rNose * 0.24, L.noseL * 0.97],
    [0, L.noseL]
  ], 18, [1.04, 1.0, 0.86], 42);
  const noseMesh = markNamedPart(makeMesh('drone_nosecone', noseGeo, matHull));
  noseMesh.rotation.x = Math.PI * 0.5;
  noseMesh.position.set(0, L.bodyY, L.noseStartZ);
  animGroup.add(noseMesh);
  noseGeo.dispose();

  const collarGeo = makeLatheProfile([
    [L.rNose * 0.88, 0],
    [L.rNose * 1.09, 0],
    [L.rNose * 1.09, 0.042 * S],
    [L.rNose * 0.88, 0.042 * S],
    [L.rNose * 0.88, 0]
  ], 18, [1.04, 1.0, 0.86], 28);
  const collarMesh = makeMesh('nose_seeker_collar', collarGeo, matDark);
  collarMesh.rotation.x = Math.PI * 0.5;
  collarMesh.position.set(0, L.bodyY, L.noseStartZ - 0.012 * S);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const lensGeo = new THREE.SphereGeometry(L.rNose * 0.34, 14, 10);
  const lensMesh = markNamedPart(makeMesh('seeker_optical_dome', lensGeo, matGlass, false));
  lensMesh.scale.set(1.0, 0.92, 0.72);
  lensMesh.position.set(0, L.bodyY - 0.008 * S, L.noseTipZ - 0.032 * S);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  const seekerCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0));
  const seekerCore = makeMesh('seeker_fault_led', seekerCoreGeo, matEmissive, false);
  seekerCore.position.set(0.016 * S, L.bodyY - 0.006 * S, L.noseTipZ - 0.046 * S);
  animGroup.add(seekerCore);
  seekerCoreGeo.dispose();

  // Bent pitot probe (asymmetric damage accent on +X nose side)
  const pitotGeo = makeTaperedTube(
    [
      [L.rNose * 0.62, L.bodyY + 0.028 * S, L.noseStartZ + L.noseL * 0.42],
      [L.rNose * 0.74, L.bodyY + 0.055 * S, L.noseStartZ + L.noseL * 0.68],
      [L.rNose * 0.88, L.bodyY + 0.018 * S, L.noseStartZ + L.noseL * 0.90]
    ],
    [0.011 * S, 0.008 * S, 0.005 * S],
    10, 7
  );
  const pitotMesh = makeMesh('bent_pitot_probe', pitotGeo, matMetal);
  animGroup.add(pitotMesh);
  pitotGeo.dispose();

  // 4. Rear Tapered Tailcone & Charred Exhaust Thruster (-Z)
  const tailGeo = makeLatheProfile([
    [0, 0],
    [L.rNose * 0.98, 0],
    [L.rNose * 0.84, L.tailL * 0.48],
    [L.rNozzle * 1.18, L.tailL * 0.88],
    [L.rNozzle * 1.05, L.tailL],
    [0, L.tailL]
  ], 16, [1.02, 1.0, 0.86], 40);
  const tailMesh = markNamedPart(makeMesh('drone_tailcone', tailGeo, matTrim));
  tailMesh.rotation.x = -Math.PI * 0.5;
  tailMesh.position.set(0, L.bodyY, L.tailStartZ);
  animGroup.add(tailMesh);
  tailGeo.dispose();

  const nozzleGeo = makeLatheProfile([
    [0, 0],
    [L.rNozzle * 1.14, 0],
    [L.rNozzle * 0.96, 0.068 * S],
    [L.rNozzle * 0.66, 0.068 * S],
    [L.rNozzle * 0.52, 0.018 * S],
    [0, 0.018 * S]
  ], 16, null, 28);
  const nozzleMesh = markNamedPart(makeMesh('exhaust_nozzle_bell', nozzleGeo, matDark));
  nozzleMesh.rotation.x = -Math.PI * 0.5;
  nozzleMesh.position.set(0, L.bodyY, L.tailEndZ + 0.010 * S);
  animGroup.add(nozzleMesh);
  nozzleGeo.dispose();

  const emberGeo = new THREE.TorusGeometry(L.rNozzle * 0.58, 0.012 * S, 8, 16);
  const emberMesh = makeMesh('exhaust_ember_ring', emberGeo, matEmissive, false);
  emberMesh.position.set(0, L.bodyY, L.tailEndZ - 0.044 * S);
  animGroup.add(emberMesh);
  emberGeo.dispose();

  // Rear Dorsal Fin (positioned well behind lidHingeZ for zero hinge sweep conflict) & Asymmetric Tail Stabilizers
  const dorsalFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.16 * S, 0], [0.07 * S, 0.16 * S], [-0.03 * S, 0.15 * S]],
    0.024 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const dorsalFin = markNamedPart(makeMesh('rear_dorsal_fin', dorsalFinGeo, matHull));
  dorsalFin.position.set(0, L.bodyY + L.hullH * 0.34, L.tailEndZ + 0.045 * S);
  animGroup.add(dorsalFin);
  dorsalFinGeo.dispose();

  const stabLGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.22 * S, -0.04 * S], [0.18 * S, -0.14 * S], [0, -0.12 * S]],
    0.020 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const stabL = makeMesh('tail_stabilizer_l', stabLGeo, matTrim);
  stabL.position.set(L.rNozzle * 0.92, L.bodyY, L.tailEndZ + 0.14 * S);
  stabL.rotation.z = -0.18;
  animGroup.add(stabL);
  stabLGeo.dispose();

  const stabRGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [-0.09 * S, -0.02 * S], [-0.07 * S, -0.10 * S], [0, -0.12 * S]],
    0.020 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const stabR = makeMesh('tail_stabilizer_r_broken', stabRGeo, matTrim);
  stabR.position.set(-L.rNozzle * 0.92, L.bodyY, L.tailEndZ + 0.14 * S);
  stabR.rotation.z = 0.28;
  animGroup.add(stabR);
  stabRGeo.dispose();

  // 5. Asymmetric Main Wings: Left Intact-Drooping Wing (+X) & Right Sheared Stub + Exposed Spars (-X)
  const wingLGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, L.wingChord * 0.52], [L.wingSpanL, -L.wingChord * 0.12], [L.wingSpanL * 0.92, -L.wingChord * 0.52], [0, -L.wingChord * 0.44]],
    0.030 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const wingL = markNamedPart(makeMesh('main_wing_l', wingLGeo, matHull));
  wingL.position.set(L.hullW * 0.44, L.bodyY + 0.012 * S, 0.04 * S);
  wingL.rotation.z = -0.12;
  animGroup.add(wingL);
  wingLGeo.dispose();

  const tipPodGeo = makeRoundedBox(0.042 * S, 0.044 * S, 0.15 * S, 0.012 * S, 1, 2.5);
  const tipPodL = makeMesh('wingtip_sensor_pod_l', tipPodGeo, matDark);
  tipPodL.position.set(L.hullW * 0.44 + L.wingSpanL * 0.94, L.bodyY - 0.052 * S, -0.05 * S);
  tipPodL.rotation.z = -0.12;
  animGroup.add(tipPodL);
  tipPodGeo.dispose();

  const stubRGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, L.wingChord * 0.52], [-0.15 * S, L.wingChord * 0.28], [-0.11 * S, -0.04 * S], [-0.17 * S, -L.wingChord * 0.34], [0, -L.wingChord * 0.44]],
    0.030 * S, 0.007 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const stubR = markNamedPart(makeMesh('broken_wing_stub_r', stubRGeo, matHull));
  stubR.position.set(-L.hullW * 0.44, L.bodyY + 0.012 * S, 0.04 * S);
  stubR.rotation.z = 0.08;
  animGroup.add(stubR);
  stubRGeo.dispose();

  // Exposed bent metallic spars & hanging cable from right sheared wing stub
  makeStrutBetween(
    'exposed_wing_spar_1',
    [-L.hullW * 0.44 - 0.06 * S, L.bodyY + 0.016 * S, 0.08 * S],
    [-L.hullW * 0.44 - 0.25 * S, L.bodyY - 0.032 * S, 0.05 * S],
    0.011 * S,
    matMetal,
    { embed: 0.012 * S, parent: animGroup }
  );
  makeStrutBetween(
    'exposed_wing_spar_2',
    [-L.hullW * 0.44 - 0.06 * S, L.bodyY + 0.010 * S, -0.02 * S],
    [-L.hullW * 0.44 - 0.22 * S, L.bodyY + 0.048 * S, -0.05 * S],
    0.009 * S,
    matBrass,
    { embed: 0.012 * S, parent: animGroup }
  );

  const hangWireGeo = makeTaperedTube(
    [
      [-L.hullW * 0.44 - 0.11 * S, L.bodyY + 0.004 * S, 0.03 * S],
      [-L.hullW * 0.44 - 0.20 * S, L.bodyY - 0.065 * S, 0.04 * S],
      [-L.hullW * 0.44 - 0.16 * S, L.bermH + 0.022 * S, 0.06 * S]
    ],
    [0.009 * S, 0.008 * S, 0.007 * S],
    12, 7
  );
  const hangWire = makeMesh('severed_wing_cable', hangWireGeo, matCable);
  animGroup.add(hangWire);
  hangWireGeo.dispose();

  // 6. Interior Salvage Electronics & Registered Energy Core (Inside Hollow Bay)
  const cellBlockGeo = makeRoundedBox(L.hullW * 0.62, 0.085 * S, L.midL * 0.36, 0.012 * S, 1, 2.6);
  const cellBlock = markNamedPart(makeMesh('interior_battery_block', cellBlockGeo, matDark));
  cellBlock.position.set(0, L.bodyY - 0.025 * S, -L.midL * 0.14);
  animGroup.add(cellBlock);
  cellBlockGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bodyY + 0.022 * S, L.midL * 0.14], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.2 }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const coreMesh = makeMesh('salvage_power_core', coreGeo, matEmissive, false);
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const bayWireGeo = makeTaperedTube(
    [
      [-0.055 * S, L.bodyY + 0.010 * S, -L.midL * 0.08],
      [-0.075 * S, L.bodyY + 0.072 * S, 0.01 * S],
      [0.045 * S, L.bodyY + 0.012 * S, L.midL * 0.12]
    ],
    0.009 * S, 12, 7
  );
  const bayWire = makeMesh('interior_jumper_cable', bayWireGeo, matCable);
  animGroup.add(bayWire);
  bayWireGeo.dispose();

  // 7. Hinged Dorsal Avionics / Salvage Hatch (Zeroed Rest Pose via lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const hatchL = L.midL * 0.92;
  const hatchW = L.hullW * 0.96;
  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(hatchW, L.lidThick, hatchL, 0.010 * S, 1, 2.5));
  const lidMesh = markNamedPart(makeMesh('dorsal_salvage_hatch', lidGeo, matHull));
  lidMesh.position.set(0, L.lidThick * 0.5, hatchL * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const ribGeo = makeRoundedBox(0.026 * S, 0.018 * S, hatchL * 0.84, 0.005 * S, 1, 2.8);
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`hatch_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matTrim);
    rib.position.set(sx * (hatchW * 0.36), L.lidThick + 0.005 * S, hatchL * 0.5);
    lidOffset.add(rib);

    const hingeKnuckle = makeMesh(`hatch_hinge_${sx > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.044 * S, 8), matMetal);
    hingeKnuckle.rotation.z = Math.PI * 0.5;
    hingeKnuckle.position.set(sx * (hatchW * 0.28), 0.004 * S, 0.004 * S);
    lidOffset.add(hingeKnuckle);
  }
  ribGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.024 * S, 0.032 * S, 0.006 * S, 1, 2.8));
  const latchMesh = makeMesh('hatch_front_latch', latchGeo, matBrass);
  latchMesh.position.set(0, L.lidThick * 0.45, hatchL + 0.006 * S);
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sz of [0.12, 0.88]) {
      const hr = makeMesh(`hatch_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0.5 ? 'f' : 'b'}`, rivetGeo, matBrass);
      hr.position.set(sx * (hatchW * 0.41), L.lidThick + 0.004 * S, hatchL * sz);
      lidOffset.add(hr);
    }
  }
  rivetGeo.dispose();

  // 8. Canvas Decals (Hazard Hatch Stencil & Flank Serial Number)
  const matHazardDecal = makeCanvasDecal('mat_hatch_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8B838';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 24, 0);
      ctx2d.lineTo(x + 24 - 28, 34);
      ctx2d.lineTo(x - 28, 34);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E8B838';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 44, w - 20, h - 54);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION // UXO-09', w * 0.5, h * 0.58, w - 44);
    ctx2d.fillStyle = '#E8B838';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('SALVAGE BAY', w * 0.5, h * 0.80, w - 44);
  }, { width: 256, height: 256, roughness: 0.44, metalness: 0.12 });

  mountSurfaceDecal('hatch_hazard_stencil', lidMesh, matHazardDecal, [hatchW * 0.56, hatchL * 0.62], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const matFlankDecal = makeCanvasDecal('mat_flank_serial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = 'rgba(28, 32, 38, 0.85)';
    ctx2d.fillRect(4, 4, w - 8, h - 8);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DRN-04', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 96, roughness: 0.48, metalness: 0.10 });

  mountSurfaceDecal('fuselage_serial_l', bayMesh, matFlankDecal, [L.midL * 0.48, L.hullH * 0.34], {
    face: '+x',
    offsetUV: [0, 0.036 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 9. Optional Detached Wing & Impact Debris Cluster (Structure Knob)
  if (L.hasBrokenWingDebris) {
    const detachedWingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0.11 * S], [-0.36 * S, -0.02 * S], [-0.31 * S, -0.14 * S], [0.02 * S, -0.10 * S]],
      0.026 * S, 0.006 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    const detachedWing = markNamedPart(makeMesh('detached_wing_debris', detachedWingGeo, matHull));
    detachedWing.position.set(-L.hullW * 0.96, L.bermH + 0.028 * S, -0.08 * S);
    detachedWing.rotation.set(0.06, 0.42 + (rand() - 0.5) * 0.06, -0.10);
    animGroup.add(detachedWing);
    detachedWingGeo.dispose();

    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.068 * S, {
      wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.6, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.05, seed: 19
    })));
    const rockSpecs = [
      [1,  L.hullW * 0.98, L.bermH * 0.56,  L.midL * 0.55, 1.05],
      [2, -L.hullW * 0.88, L.bermH * 0.54,  L.midL * 0.62, 0.88],
      [3,  L.hullW * 0.72, L.bermH * 0.52, -L.midL * 0.72, 0.92]
    ];
    for (const [ri, rx, ry, rz, rScale] of rockSpecs) {
      const rock = makeMesh(`impact_debris_rock_${ri}`, rockGeo, matSoil);
      rock.position.set(rx, ry, rz);
      rock.scale.setScalar(rScale);
      rock.rotation.set(0.04 * ri, 1.1 * ri, -0.03 * ri);
      animGroup.add(rock);
    }
    rockGeo.dispose();

    const plateScrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.018 * S, 0.11 * S, 0.004 * S, 1, 2.8));
    const plateScrap = makeMesh('scattered_armor_scrap', plateScrapGeo, matTrim);
    plateScrap.position.set(L.hullW * 0.86, L.bermH + 0.014 * S, -L.midL * 0.36);
    plateScrap.rotation.set(0.05, -0.55, 0.06);
    animGroup.add(plateScrap);
    plateScrapGeo.dispose();
  }

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.bodyY + 0.025 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.008 * S, hatchL * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.bodyY, L.noseTipZ], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider([bayMesh, noseMesh, tailMesh, bermMesh], {
    name: 'col_drone_hull',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([wingL, stubR], {
    name: 'col_drone_wings',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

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