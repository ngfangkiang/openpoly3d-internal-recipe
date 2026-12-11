// Asset: underground_bunker_door | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid) | Rig: hinge_mechanism (door_l_pivot + wheel_pivot)
// Blueprint: Reinforced concrete bulkhead wall, recessed airlock jamb, hinged armored blast door, 6-spoke vault handwheel, hazard beacon & conduit pipes

export const meta = {
  id: 'underground_bunker_door',
  name: 'Underground Bunker Door',
  pack: 'modular_building_kit',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'openable_door', 'tiling_wall', 'vault_lock', 'customizable_colorway'],
  sceneTags: ['bunker', 'underground', 'blast_door', 'vault', 'industrial', 'modular', 'military', 'shelter'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular wall mating anchor at x = -1.0m',
    snap_right: 'Right 2.0m modular wall mating anchor at x = +1.0m',
    wall_mount: 'Upper front bulkhead mount point for status signifiers or small sensors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'concrete_olive',
      options: ['concrete_olive', 'fallout_rust', 'arctic_facility']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wallHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.0,
      min: 2.6,
      max: 3.4,
      step: 0.2
    },
    hasSecurityRig: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasConduitPipes: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Sealed Olive Blast Door',
      values: { colorway: 'concrete_olive', accentColor: '', wallHeight: 3.0, hasSecurityRig: true, hasConduitPipes: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Bare Low Bulkhead',
      values: { colorway: 'concrete_olive', accentColor: '', wallHeight: 2.6, hasSecurityRig: false, hasConduitPipes: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Rust Shelter Open',
      values: { colorway: 'fallout_rust', accentColor: '', wallHeight: 3.4, hasSecurityRig: true, hasConduitPipes: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Arctic Lockdown Alert',
      values: { colorway: 'arctic_facility', accentColor: '#FF9E2C', wallHeight: 3.0, hasSecurityRig: true, hasConduitPipes: false, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Piped Utility Vault',
      values: { colorway: 'fallout_rust', accentColor: '#00E5FF', wallHeight: 3.2, hasSecurityRig: false, hasConduitPipes: true, openAmount: 0.6, nightMode: false }
    }
  },
  relatedAssets: [
    'bunker_concrete_wall',
    'bunker_vent_shaft_wall',
    'bunker_control_console',
    'bunker_supply_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['concrete_olive', 'fallout_rust', 'arctic_facility'], 'concrete_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
  const hasSecurityRig = options.hasSecurityRig !== undefined ? Boolean(options.hasSecurityRig) : true;
  const hasConduitPipes = options.hasConduitPipes !== undefined ? Boolean(options.hasConduitPipes) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, wallHeight, hasSecurityRig, hasConduitPipes, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    concrete_olive: {
      concrete: '#777E85',
      concreteTrim: '#565D65',
      armor: '#4D5C4E',
      steel: '#3C434C',
      hazard: '#D4A238',
      beacon: '#FF9E2C'
    },
    fallout_rust: {
      concrete: '#7E766E',
      concreteTrim: '#5B534C',
      armor: '#6E4634',
      steel: '#3A3839',
      hazard: '#C96A2B',
      beacon: '#FF523B'
    },
    arctic_facility: {
      concrete: '#B8C2CC',
      concreteTrim: '#7D8996',
      armor: '#4B5B6E',
      steel: '#37404B',
      hazard: '#2F6FD6',
      beacon: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.concrete_olive;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const wallW = 2.0;
  const wallH = wallHeight;
  const wallD = 0.42;
  const dadoH = 0.36;
  const corniceH = 0.20;
  const doorW = 1.12;
  const doorH = 2.06;
  const sillH = 0.065;
  const jambThick = 0.075;
  const leafW = doorW - 0.09;
  const leafH = doorH - sillH - 0.04;
  const leafD = 0.13;
  const sidePierW = (wallW - doorW) * 0.5;
  const headerH = wallH - corniceH - doorH;
  const hingeX = -doorW * 0.5 + 0.045;
  const hingeZ = wallD * 0.5 - 0.045;
  const rWheel = 0.22;
  const rHub = 0.056;
  const rPipe = 0.028;
  const rRivet = 0.013;
  const rHinge = 0.032;
  const rBolt = 0.022;
  const rBeacon = 0.052;

  const L = strictLayout({
    wallW, wallH, wallD, dadoH, corniceH, doorW, doorH, sillH, jambThick,
    leafW, leafH, leafD, sidePierW, headerH, hingeX, hingeZ,
    rWheel, rHub, rPipe, rRivet, rHinge, rBolt, rBeacon
  });

  const matConcrete = makeMat('mat_bunker_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matConcreteTrim = makeMat('mat_bunker_concrete_trim', 'stone_mineral', {
    color: pal.concreteTrim, roughness: 0.84, metalness: 0.04,
    aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
  });
  const matArmor = makeMat('mat_bunker_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.48, metalness: 0.38, hdrMetalness: 0.72,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_bunker_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matHazard = makeMat('mat_bunker_hazard', 'secondary_trim', {
    color: pal.hazard, roughness: 0.46, metalness: 0.14
  });
  const matGlass = makeMat('mat_bunker_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.52, depthWrite: false
  });
  const matBeacon = makeMat('mat_bunker_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.08,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.25,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matHeaderStencil = makeCanvasDecal('mat_bunker_header_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D4A238';
    const stripeW = 28;
    for (let sx = -h; sx < w + h; sx += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + stripeW, 0);
      ctx2d.lineTo(sx + stripeW - 22, 22);
      ctx2d.lineTo(sx - 22, 22);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h - 22);
      ctx2d.lineTo(sx + stripeW, h - 22);
      ctx2d.lineTo(sx + stripeW - 22, h);
      ctx2d.lineTo(sx - 22, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#E8EEF2';
    ctx2d.font = 'bold 40px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SECTOR 07 // BLAST DOOR', w * 0.5, h * 0.52, w - 36);
  }, { width: 512, height: 128, roughness: 0.54, metalness: 0.12 });

  const matVaultEmblem = makeCanvasDecal('mat_bunker_vault_emblem', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B3139';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A238';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A238';
    for (let i = 0; i < 3; i++) {
      const a0 = (i * 2 * Math.PI) / 3 - Math.PI * 0.5 - 0.42;
      const a1 = a0 + 0.84;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.arc(cx, cy, w * 0.30, a0, a1);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#2B3139';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.10, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#E8EEF2';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('07', cx, cy, w * 0.18);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.48, metalness: 0.18 });

  const matKeypadDecal = makeCanvasDecal('mat_bunker_keypad_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B222A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#113844';
    ctx2d.fillRect(16, 16, w - 32, 44);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SEALED', w * 0.5, 38, w - 44);
    ctx2d.fillStyle = '#9AA6B2';
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 3; col++) {
        ctx2d.fillRect(24 + col * 42, 78 + row * 38, 30, 26);
      }
    }
  }, {
    width: 160, height: 240, transparent: false, roughness: 0.24, metalness: 0.15,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.15,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.85
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.concrete_olive;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_bunker_concrete) matByName.mat_bunker_concrete.color.set(p.concrete);
    if (matByName.mat_bunker_concrete_trim) matByName.mat_bunker_concrete_trim.color.set(p.concreteTrim);
    if (matByName.mat_bunker_armor) matByName.mat_bunker_armor.color.set(p.armor);
    if (matByName.mat_bunker_steel) matByName.mat_bunker_steel.color.set(p.steel);
    if (matByName.mat_bunker_hazard) matByName.mat_bunker_hazard.color.set(p.hazard);
    if (matByName.mat_bunker_beacon) {
      matByName.mat_bunker_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_bunker_beacon, bHex, 0.25);
      setNightEmissive(matByName.mat_bunker_beacon, bHex, 1.55);
    }
    if (matByName.mat_bunker_keypad_decal) {
      setDayEmissive(matByName.mat_bunker_keypad_decal, '#00E5FF', 0.15);
      setNightEmissive(matByName.mat_bunker_keypad_decal, '#00E5FF', 0.85);
    }
  });

  // 1. Primary 2.000m Concrete Bulkhead Piers, Dado, Header & Cornice
  const pierGeo = makeRoundedBox(L.sidePierW, L.wallH - L.corniceH, L.wallD, 0.014, {
    segments: 1, smoothness: 2.5, flatAxes: ['x']
  });
  const dadoGeo = makeRoundedBox(L.sidePierW - 0.016, L.dadoH, L.wallD + 0.044, 0.014, 1, 2.5);
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.095, 0], [0.095, 0.34], [0.045, L.wallH - L.corniceH - 0.14], [0, L.wallH - L.corniceH - 0.14]],
    0.11, 0.010, { axis: 'x', cornerRadius: 0.010, bevelSegments: 1 }
  ));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
    const pier = markNamedPart(makeMesh(`bunker_pier_${tag}`, pierGeo, matConcrete));
    pier.position.set(pierX, (L.wallH - L.corniceH) * 0.5, 0);
    animGroup.add(pier);

    const dado = makeMesh(`bunker_dado_${tag}`, dadoGeo, matConcreteTrim);
    dado.position.set(pierX - sgn * 0.008, L.dadoH * 0.5, 0);
    animGroup.add(dado);

    const rearRib = makeMesh(`bunker_rear_buttress_${tag}`, buttressGeo, matConcreteTrim);
    rearRib.rotation.y = Math.PI;
    rearRib.position.set(sgn * 0.78, 0.04, -L.wallD * 0.5 + 0.01);
    animGroup.add(rearRib);
  }
  pierGeo.dispose();
  dadoGeo.dispose();
  buttressGeo.dispose();

  const headerMesh = markNamedPart(makeMesh(
    'bunker_header',
    makeRoundedBox(L.doorW, L.headerH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
    matConcrete
  ));
  headerMesh.position.set(0, L.doorH + L.headerH * 0.5, 0);
  animGroup.add(headerMesh);

  const corniceMesh = markNamedPart(makeMesh(
    'bunker_cornice',
    makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.068, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
    matConcreteTrim
  ));
  corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
  animGroup.add(corniceMesh);

  // Top-down detail: maintenance plate & twin steel lifting lugs
  const topPlate = makeMesh(
    'bunker_top_hatch',
    bakeConvexEdgeHighlight(makeRoundedBox(0.76, 0.026, 0.28, 0.008, 1, 2.6)),
    matSteel
  );
  topPlate.position.set(0, L.wallH + 0.010, 0);
  animGroup.add(topPlate);

  const lugGeo = new THREE.TorusGeometry(0.042, 0.012, 6, 12, Math.PI);
  for (const sgn of [-1, 1]) {
    const lug = makeMesh(`bunker_top_lug_${sgn > 0 ? 'l' : 'r'}`, lugGeo, matSteel);
    lug.position.set(sgn * 0.68, L.wallH - 0.004, 0);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  // 2. Recessed Steel Airlock Vestibule & Armored Frame Surround
  const vestibule = markNamedPart(makeMesh(
    'bunker_airlock_vestibule',
    makeRecessedPanel(L.doorW - 0.016, L.doorH, 0.34, 0.072, 0.28, 0.012),
    matSteel
  ));
  vestibule.position.set(0, L.doorH * 0.5, -0.03);
  vestibule.userData.aoOccluder = false;
  animGroup.add(vestibule);

  const frameSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jambThick, L.doorH + 0.04, L.wallD + 0.056, 0.014, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const fSide = makeMesh(`bunker_frame_${sgn > 0 ? 'l' : 'r'}`, frameSideGeo, matSteel);
    fSide.position.set(sgn * (L.doorW * 0.5 + L.jambThick * 0.5 - 0.01), (L.doorH + 0.04) * 0.5, 0);
    animGroup.add(fSide);
  }
  frameSideGeo.dispose();

  const frameTop = markNamedPart(makeMesh(
    'bunker_frame_lintel',
    bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + L.jambThick * 2 + 0.04, 0.14, L.wallD + 0.072, 0.016, 1, 2.6)),
    matSteel
  ));
  frameTop.position.set(0, L.doorH + 0.06, 0);
  animGroup.add(frameTop);

  const sillMesh = markNamedPart(makeMesh(
    'bunker_threshold_sill',
    bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.02, L.sillH, L.wallD + 0.06, 0.012, 1, 2.6)),
    matHazard
  ));
  sillMesh.position.set(0, L.sillH * 0.5, 0);
  animGroup.add(sillMesh);

  // Corner blast gussets on upper doorframe
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.16, 0], [0, -0.16]],
    0.048, 0.008, { axis: 'z', cornerRadius: 0.008, bevelSegments: 1 }
  ));
  for (const sgn of [-1, 1]) {
    const gMesh = makeMesh(`bunker_corner_gusset_${sgn > 0 ? 'l' : 'r'}`, gussetGeo, matHazard);
    gMesh.position.set(sgn * (L.doorW * 0.5 - 0.01), L.doorH - 0.01, L.wallD * 0.5 + 0.015);
    if (sgn > 0) gMesh.rotation.y = Math.PI;
    animGroup.add(gMesh);
  }
  gussetGeo.dispose();

  // Header hazard stencil plaque
  const headerPlaque = makeMesh(
    'bunker_header_plaque',
    bakeConvexEdgeHighlight(makeRoundedBox(0.98, 0.24, 0.032, 0.008, 1, 2.6)),
    matSteel
  );
  headerPlaque.position.set(0, L.doorH + 0.28, L.wallD * 0.5 + 0.012);
  animGroup.add(headerPlaque);
  mountSurfaceDecal('bunker_header_stencil_decal', headerPlaque, matHeaderStencil, [0.92, 0.21], {
    face: '+z', surfaceOffset: 0.0045, parent: animGroup
  });

  // 3. Hinged Heavy Armored Blast Door (Zeroed Rest Pose + Offset Sink)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hingeX, 0, L.hingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.55, 0] });

  const leafCenterX = L.leafW * 0.5;
  const leafCenterY = L.sillH + L.leafH * 0.5 + 0.015;

  const doorLeaf = markNamedPart(makeMesh(
    'bunker_door_leaf',
    bakeConvexEdgeHighlight(makeRoundedBox(L.leafW, L.leafH, L.leafD, 0.020, 2, 2.4)),
    matArmor
  ));
  doorLeaf.position.set(leafCenterX, leafCenterY, 0);
  doorOff.add(doorLeaf);

  // Front & rear recessed armor panels for 360-degree industrial depth
  const frontRecess = makeMesh(
    'bunker_door_front_recess',
    makeRecessedPanel(L.leafW - 0.14, L.leafH - 0.16, 0.036, 0.065, 0.024, 0.008),
    matSteel
  );
  frontRecess.position.set(leafCenterX, leafCenterY, L.leafD * 0.5 + 0.008);
  doorOff.add(frontRecess);

  const rearRecess = makeMesh(
    'bunker_door_rear_recess',
    makeRecessedPanel(L.leafW - 0.18, L.leafH - 0.20, 0.032, 0.060, 0.022, 0.008, { face: '-z' }),
    matSteel
  );
  rearRecess.position.set(leafCenterX, leafCenterY, -L.leafD * 0.5 - 0.008);
  doorOff.add(rearRecess);

  // Rear emergency push-bar on back of blast door
  const rearBar = makeStrutBetween(
    'bunker_rear_release_bar',
    [L.leafW * 0.16, L.sillH + L.leafH * 0.50, -L.leafD * 0.5 - 0.055],
    [L.leafW * 0.84, L.sillH + L.leafH * 0.50, -L.leafD * 0.5 - 0.055],
    0.018, matHazard, { embed: 0.01, radialSeg: 8, parent: doorOff }
  );
  for (const bx of [L.leafW * 0.22, L.leafW * 0.78]) {
    makeStrutBetween(
      `bunker_rear_bar_mount_${bx > L.leafW * 0.5 ? 'r' : 'l'}`,
      [bx, L.sillH + L.leafH * 0.50, -L.leafD * 0.5 + 0.01],
      [bx, L.sillH + L.leafH * 0.50, -L.leafD * 0.5 - 0.058],
      0.016, matSteel, { embed: 0.01, radialSeg: 8, parent: doorOff }
    );
  }
  void rearBar;

  // Armored upper viewport slit + protective bars
  const viewFrame = markNamedPart(makeMesh(
    'bunker_door_viewport',
    makeRecessedPanel(0.46, 0.20, 0.046, 0.036, 0.032, 0.008),
    matSteel
  ));
  viewFrame.position.set(leafCenterX, L.sillH + L.leafH * 0.78, L.leafD * 0.5 + 0.016);
  doorOff.add(viewFrame);

  const viewGlass = makeMesh(
    'bunker_viewport_glass',
    makeRoundedBox(0.38, 0.125, 0.014, 0.004, 1, 2.5),
    matGlass, false
  );
  viewGlass.position.set(leafCenterX, L.sillH + L.leafH * 0.78, L.leafD * 0.5 + 0.020);
  doorOff.add(viewGlass);

  for (const [bi, bx] of [[1, -0.10], [2, 0.0], [3, 0.10]]) {
    makeStrutBetween(
      `bunker_viewport_bar_${bi}`,
      [leafCenterX + bx, L.sillH + L.leafH * 0.78 - 0.075, L.leafD * 0.5 + 0.034],
      [leafCenterX + bx, L.sillH + L.leafH * 0.78 + 0.075, L.leafD * 0.5 + 0.034],
      0.009, matSteel, { embed: 0.012, radialSeg: 6, parent: doorOff }
    );
  }

  // Circular sector emblem decal mounted on lower door armor plate
  const emblemPlate = makeMesh(
    'bunker_emblem_plate',
    makeLatheProfile([[0, -0.012], [0.16, -0.012], [0.165, 0.006], [0.155, 0.012], [0, 0.012]], 20),
    matSteel
  );
  emblemPlate.rotation.x = Math.PI * 0.5;
  emblemPlate.position.set(leafCenterX, L.sillH + L.leafH * 0.22, L.leafD * 0.5 + 0.014);
  doorOff.add(emblemPlate);
  mountSurfaceDecal('bunker_vault_emblem_decal', emblemPlate, matVaultEmblem, [0.27, 0.27], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: doorOff
  });

  // Heavy barrel hinges centered directly on door_l_pivot axis
  const hingeProfile = [
    [0, -0.10], [L.rHinge, -0.10], [L.rHinge * 1.12, -0.08],
    [L.rHinge * 1.12, 0.08], [L.rHinge, 0.10], [0, 0.10]
  ];
  const hingeBarrelGeo = makeLatheProfile(hingeProfile, 12);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.10, 0.028, 0.008, 1, 2.6));
  const hingeHeights = [L.sillH + 0.34, L.sillH + L.leafH * 0.50, L.sillH + L.leafH - 0.32];
  for (let i = 0; i < hingeHeights.length; i++) {
    const hy = hingeHeights[i];
    const barrel = makeMesh(`bunker_hinge_barrel_${i + 1}`, hingeBarrelGeo, matSteel);
    barrel.position.set(0, hy, 0.045);
    doorOff.add(barrel);

    const strap = makeMesh(`bunker_hinge_strap_${i + 1}`, hingeStrapGeo, matHazard);
    strap.position.set(0.12, hy, L.leafD * 0.5 + 0.018);
    doorOff.add(strap);
  }
  hingeBarrelGeo.dispose();
  hingeStrapGeo.dispose();

  // Locking deadbolts on right edge of door leaf
  const boltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.075], [L.rBolt * 0.72, 0.09], [0, 0.09]], 10);
  const boltRetract = openAmount * 0.032;
  for (let i = 0; i < 3; i++) {
    const by = L.sillH + 0.36 + i * ((L.leafH - 0.72) * 0.5);
    const bolt = makeMesh(`bunker_deadbolt_${i + 1}`, boltGeo, matSteel);
    bolt.rotation.z = -Math.PI * 0.5;
    bolt.position.set(L.leafW - 0.018 - boltRetract, by, 0);
    doorOff.add(bolt);
  }
  boltGeo.dispose();

  // Chunky perimeter rivets on blast door
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const rivetYList = [L.sillH + 0.14, L.sillH + L.leafH * 0.50, L.sillH + L.leafH - 0.14];
  for (let ri = 0; ri < rivetYList.length; ri++) {
    for (const rx of [0.09, L.leafW - 0.09]) {
      const rv = makeMesh(`bunker_door_rivet_${ri}_${rx > 0.5 ? 'r' : 'l'}`, rivetGeo, matSteel);
      rv.position.set(rx, rivetYList[ri], L.leafD * 0.5 + 0.022);
      doorOff.add(rv);
    }
  }
  rivetGeo.dispose();

  // 4. Articulated 6-Spoke Vault Handwheel (wheel_pivot -> wheel_turn_offset)
  const wheelY = L.sillH + L.leafH * 0.50;
  const wheelPivot = markNamedPart(mountPivotAtLocal(
    'wheel_pivot', doorOff, [L.leafW * 0.56, wheelY, L.leafD * 0.5 + 0.088],
    {
      role: 'vault_wheel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      defaultOpenRatio: openAmount
    }
  ));
  const wheelOff = makeOffsetGroup(wheelPivot, 'wheel_turn_offset', { rot: [0, 0, openAmount * Math.PI * 0.75] });

  // Axle boss bridging into door face
  makeStrutBetween(
    'vault_wheel_axle',
    [0, 0, -0.10],
    [0, 0, 0.025],
    0.036, matSteel, { embed: 0.01, radialSeg: 10, parent: wheelOff }
  );

  const hubGeo = makeLatheProfile([
    [0, -0.032], [L.rHub, -0.032], [L.rHub * 1.08, 0.010], [L.rHub * 0.78, 0.036], [0, 0.036]
  ], 14);
  const wheelHub = markNamedPart(makeMesh('vault_wheel_hub', hubGeo, matHazard));
  wheelHub.rotation.x = Math.PI * 0.5;
  wheelOff.add(wheelHub);
  hubGeo.dispose();

  const rimGeo = new THREE.TorusGeometry(L.rWheel, 0.024, 10, 24);
  const wheelRim = markNamedPart(makeMesh('vault_wheel_rim', rimGeo, matHazard));
  wheelOff.add(wheelRim);
  rimGeo.dispose();

  for (let si = 0; si < 6; si++) {
    const ang = (si * Math.PI * 2) / 6;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    makeStrutBetween(
      `vault_wheel_spoke_${si + 1}`,
      [ca * (L.rHub * 0.75), sa * (L.rHub * 0.75), 0],
      [ca * (L.rWheel - 0.008), sa * (L.rWheel - 0.008), 0],
      0.014, matSteel, { embed: 0.014, radialSeg: 8, parent: wheelOff }
    );
  }

  // 5. Optional Security Rig: Overhead Caged Hazard Beacon + Wall Keypad Terminal
  if (hasSecurityRig) {
    const beaconY = L.wallH - L.corniceH - 0.12;
    const beaconBase = markNamedPart(makeMesh(
      'security_beacon_base',
      bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.12, 0.14, 0.014, 1, 2.6)),
      matSteel
    ));
    beaconBase.position.set(0.68, beaconY, L.wallD * 0.5 + 0.05);
    animGroup.add(beaconBase);

    const lensGeo = makeLatheProfile([
      [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.065], [L.rBeacon * 0.72, 0.095], [0, 0.105]
    ], 14);
    const beaconLens = markNamedPart(makeMesh('security_beacon_lens', lensGeo, matBeacon, false));
    beaconLens.rotation.x = Math.PI * 0.5;
    beaconLens.position.set(0.68, beaconY, L.wallD * 0.5 + 0.105);
    animGroup.add(beaconLens);
    lensGeo.dispose();

    const cageRing = makeMesh('security_beacon_cage', new THREE.TorusGeometry(L.rBeacon + 0.014, 0.007, 6, 14), matSteel);
    cageRing.position.set(0.68, beaconY, L.wallD * 0.5 + 0.165);
    animGroup.add(cageRing);

    const keypadBox = markNamedPart(makeMesh(
      'security_keypad_box',
      bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.28, 0.085, 0.012, 1, 2.6)),
      matSteel
    ));
    keypadBox.position.set(0.76, 1.32, L.wallD * 0.5 + 0.036);
    animGroup.add(keypadBox);
    mountSurfaceDecal('security_keypad_face', keypadBox, matKeypadDecal, [0.16, 0.23], {
      face: '+z', surfaceOffset: 0.0045, parent: animGroup
    });

    const statusLed = makeMesh('security_status_led', new THREE.SphereGeometry(0.016, 8, 6), matBeacon, false);
    statusLed.position.set(0.76, 1.49, L.wallD * 0.5 + 0.068);
    animGroup.add(statusLed);
  }

  // 6. Optional Exposed Steel Conduit Pipes & Rear Blast Louver
  if (hasConduitPipes) {
    const pipeFrontPts = [
      [-0.84, 0.18, L.wallD * 0.5 + 0.045],
      [-0.84, L.wallH - L.corniceH - 0.14, L.wallD * 0.5 + 0.045],
      [-0.64, L.wallH - L.corniceH - 0.14, L.wallD * 0.5 + 0.045]
    ];
    const pipeFrontGeo = makeTaperedTube(pipeFrontPts, L.rPipe, 18, 8);
    const pipeFront = markNamedPart(makeMesh('bunker_conduit_front', pipeFrontGeo, matSteel));
    animGroup.add(pipeFront);
    pipeFrontGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.036, 0.072, 0.008, 1, 2.6));
    for (let ci = 0; ci < 3; ci++) {
      const cy = 0.58 + ci * 0.85;
      if (cy < L.wallH - L.corniceH - 0.22) {
        const cl = makeMesh(`bunker_pipe_clamp_${ci + 1}`, clampGeo, matHazard);
        cl.position.set(-0.84, cy, L.wallD * 0.5 + 0.032);
        animGroup.add(cl);
      }
    }
    clampGeo.dispose();

    const pipeRearPts = [
      [0.84, 0.18, -L.wallD * 0.5 - 0.045],
      [0.84, L.wallH - L.corniceH - 0.16, -L.wallD * 0.5 - 0.045],
      [0.52, L.wallH - L.corniceH - 0.16, -L.wallD * 0.5 - 0.045]
    ];
    const pipeRearGeo = makeTaperedTube(pipeRearPts, L.rPipe * 0.92, 18, 8);
    const pipeRear = makeMesh('bunker_conduit_rear', pipeRearGeo, matSteel);
    animGroup.add(pipeRear);
    pipeRearGeo.dispose();

    const rearVent = markNamedPart(makeMesh(
      'bunker_rear_blast_louver',
      makeRecessedPanel(0.66, 0.26, 0.046, 0.036, 0.030, 0.008, { face: '-z' }),
      matSteel
    ));
    rearVent.position.set(0, L.doorH + L.headerH * 0.5, -L.wallD * 0.5 - 0.016);
    animGroup.add(rearVent);
  }

  // 7. Standard Modular Sockets & Analytical Colliders
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('wall_mount', animGroup, [0, L.wallH - L.corniceH - 0.14, L.wallD * 0.5 + 0.02], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_bunker_bulkhead',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(doorOff, {
    name: 'col_bunker_blast_door',
    type: 'box',
    parentNode: doorOff,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}