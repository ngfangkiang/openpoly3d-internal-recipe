// Asset: hedgehog_anti_tank_obstacle | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Orthogonal 3-beam Czech hedgehog anti-tank barricade with bolted gussets, barbed wire coils, sandbag nest, hazard placard, and perimeter beacon.
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'hedgehog_anti_tank_obstacle',
  name: 'Hedgehog Anti-Tank Obstacle',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'vehicle_blocker', 'tactical_cover', 'customizable_colorway'],
  sceneTags: ['military', 'barricade', 'hedgehog', 'obstacle', 'hazard', 'industrial', 'debris'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex mounting point above the central hub for tactical beacons or flags',
    front_entry: 'Front barricade face for impact VFX or tactical breach charges'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'weathered_steel', 'arctic_patrol', 'desert_storm']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    beamSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.15,
      max: 2.00,
      step: 0.05
    },
    hasBarbedWire: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSandbags: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Fortified Olive Hedgehog',
      values: { colorway: 'olive_drab', accentColor: '', beamSpan: 1.55, hasBarbedWire: true, hasSandbags: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Steel Barricade',
      values: { colorway: 'weathered_steel', accentColor: '', beamSpan: 1.20, hasBarbedWire: false, hasSandbags: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Desert Tank Trap',
      values: { colorway: 'desert_storm', accentColor: '', beamSpan: 1.95, hasBarbedWire: true, hasSandbags: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Checkpoint Beacon',
      values: { colorway: 'arctic_patrol', accentColor: '#FF5A1F', beamSpan: 1.60, hasBarbedWire: true, hasSandbags: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sandbagged Steel Girder',
      values: { colorway: 'weathered_steel', accentColor: '#FF9E2C', beamSpan: 1.75, hasBarbedWire: false, hasSandbags: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'concrete_jersey_barrier',
    'sandbag_bunker_wall',
    'concertina_wire_coil',
    'military_ammo_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'weathered_steel', 'arctic_patrol', 'desert_storm'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const beamSpan = clamp(options.beamSpan, 1.15, 2.00, 1.55);
  const hasBarbedWire = options.hasBarbedWire !== undefined ? Boolean(options.hasBarbedWire) : true;
  const hasSandbags = options.hasSandbags !== undefined ? Boolean(options.hasSandbags) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, beamSpan, hasBarbedWire, hasSandbags, nightMode, scale: scaleVal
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
    olive_drab:      { beam: '#4B5741', gusset: '#363E34', steel: '#8B95A1', sandbag: '#A89472', hazard: '#E8A825', beacon: '#FF7A1A' },
    weathered_steel: { beam: '#555E68', gusset: '#3A414A', steel: '#A6B2BE', sandbag: '#96856C', hazard: '#E69F24', beacon: '#FF4E2A' },
    arctic_patrol:   { beam: '#B5C0C9', gusset: '#4C5663', steel: '#94A2B0', sandbag: '#C4C9CC', hazard: '#F28C28', beacon: '#00E5FF' },
    desert_storm:    { beam: '#9E8764', gusset: '#5C4F3E', steel: '#9BA3AB', sandbag: '#C7B089', hazard: '#E59B22', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const beamLen = beamSpan * S;
  const halfLen = beamLen * 0.5;
  const alpha = Math.asin(1 / Math.sqrt(3));
  const cosAlpha = Math.cos(alpha);
  const sinAlpha = Math.sin(alpha);
  const beamH = 0.135 * S;
  const flangeW = 0.125 * S;
  const flangeT = 0.024 * S;
  const webT = 0.026 * S;
  const padThick = 0.028 * S;
  const centerY = halfLen * sinAlpha + beamH * 0.48;
  const gussetOuter = Math.min(0.32 * S, halfLen * 0.42);
  const gussetInner = 0.035 * S;
  const gussetT = webT + 0.022 * S;
  const signW = 0.34 * S;
  const signH = 0.17 * S;
  const signT = 0.018 * S;
  const bagW = 0.34 * S;
  const bagH = 0.13 * S;
  const bagD = 0.21 * S;
  const rHub = 0.105 * S;
  const rBeacon = 0.048 * S;
  const rBolt = 0.014 * S;

  const L = strictLayout({
    S, beamLen, halfLen, alpha, cosAlpha, sinAlpha,
    beamH, flangeW, flangeT, webT, padThick, centerY,
    gussetOuter, gussetInner, gussetT,
    signW, signH, signT, bagW, bagH, bagD,
    rHub, rBeacon, rBolt, hasBarbedWire, hasSandbags
  });

  const matBeam = makeMat('mat_hedgehog_beam', 'primary_surface', {
    color: pal.beam,
    roughness: 0.46,
    metalness: 0.40,
    hdrMetalness: 0.72,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matGusset = makeMat('mat_hedgehog_gusset', 'secondary_trim', {
    color: pal.gusset,
    roughness: 0.38,
    metalness: 0.50,
    hdrMetalness: 0.82,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_hedgehog_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matHazard = makeMat('mat_hedgehog_hazard', 'secondary_trim', {
    color: pal.hazard,
    roughness: 0.52,
    metalness: 0.06
  });
  const matSandbag = makeMat('mat_hedgehog_sandbag', 'cloth_accent', {
    color: pal.sandbag,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBeaconGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#D8ECFA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.65 : 0.18,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_hedgehog_beam) matByName.mat_hedgehog_beam.color.set(p.beam);
    if (matByName.mat_hedgehog_gusset) matByName.mat_hedgehog_gusset.color.set(p.gusset);
    if (matByName.mat_hedgehog_steel) matByName.mat_hedgehog_steel.color.set(p.steel);
    if (matByName.mat_hedgehog_hazard) matByName.mat_hedgehog_hazard.color.set(p.hazard);
    if (matByName.mat_hedgehog_sandbag) matByName.mat_hedgehog_sandbag.color.set(p.sandbag);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.18);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.65);
    }
  });

  const girderRig = makeGroup('hedgehog_girder_assembly');
  animGroup.add(girderRig);

  const beamDirs = [];
  const zAxis = new THREE.Vector3(0, 0, 1);

  for (let i = 0; i < 3; i++) {
    const phi = i * (Math.PI * 2 / 3);
    const dir = new THREE.Vector3(
      L.cosAlpha * Math.sin(phi),
      L.sinAlpha,
      L.cosAlpha * Math.cos(phi)
    ).normalize();
    beamDirs.push(dir);

    const beamGrp = makeGroup(`girder_arm_${i + 1}`);
    beamGrp.position.set(0, L.centerY, 0);
    beamGrp.quaternion.setFromUnitVectors(zAxis, dir);
    girderRig.add(beamGrp);

    // Slight step per beam guarantees zero coplanar Z-fighting at the 3-way core
    const stepShrink = i * 0.0045 * S;
    const hw = (L.flangeW - stepShrink) * 0.5;
    const hh = (L.beamH - stepShrink) * 0.5;
    const ft = L.flangeT;
    const wt = L.webT * 0.5;
    const ibeamPts = [
      [-hw, hh], [hw, hh], [hw, hh - ft], [wt, hh - ft],
      [wt, -(hh - ft)], [hw, -(hh - ft)], [hw, -hh], [-hw, -hh],
      [-hw, -(hh - ft)], [-wt, -(hh - ft)], [-wt, hh - ft], [-hw, hh - ft]
    ];
    const beamGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ibeamPts, L.beamLen, 0.005 * S, {
      axis: 'z',
      cornerRadius: 0.004 * S,
      bevelSegments: 2
    }));
    const beamMesh = markNamedPart(makeMesh(`hedgehog_ibeam_${i + 1}`, beamGeo, matBeam));
    beamGrp.add(beamMesh);
    beamGeo.dispose();

    // Reinforced notched footpad on lower grounded end
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.flangeW + 0.06 * S, L.beamH + 0.05 * S, L.padThick, 0.008 * S, 1, 2.8
    ));
    const footMesh = markNamedPart(makeMesh(`hedgehog_footpad_${i + 1}`, footGeo, matGusset));
    footMesh.position.set(0, 0, -L.halfLen + L.padThick * 0.45);
    beamGrp.add(footMesh);
    footGeo.dispose();

    // Anti-tank chisel cap on upper spike tip
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.flangeW + 0.018 * S, L.beamH + 0.018 * S, 0.055 * S, 0.008 * S, 1, 2.8, 0.78
    ));
    const capMesh = makeMesh(`hedgehog_spike_cap_${i + 1}`, capGeo, matGusset);
    capMesh.position.set(0, 0, L.halfLen - 0.018 * S);
    beamGrp.add(capMesh);
    capGeo.dispose();

    // High-visibility painted hazard collar near upper tip
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.flangeW + 0.014 * S, L.beamH + 0.014 * S, 0.095 * S, 0.006 * S, 1, 2.6
    ));
    const collarMesh = makeMesh(`hedgehog_tip_collar_${i + 1}`, collarGeo, matHazard);
    collarMesh.position.set(0, 0, L.halfLen * 0.70);
    beamGrp.add(collarMesh);
    collarGeo.dispose();
  }

  // Central welded octagonal junction hub encasing the 3-way core
  const hubGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rHub, 1)));
  const hubMesh = markNamedPart(makeMesh('hedgehog_central_hub', hubGeo, matGusset));
  hubMesh.position.set(0, L.centerY, 0);
  girderRig.add(hubMesh);
  hubGeo.dispose();

  // 3 orthogonal triangular steel gusset plates + 12 oversized hex bolts
  const gussetPts = [
    [L.gussetInner, 0],
    [L.gussetOuter, 0],
    [L.gussetOuter * 0.92, 0.045 * S],
    [0.045 * S, L.gussetOuter * 0.92],
    [0, L.gussetOuter],
    [0, L.gussetInner]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, L.gussetT, 0.004 * S, {
    axis: 'z',
    cornerRadius: 0.006 * S,
    bevelSegments: 1
  }));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, L.gussetT + 0.022 * S, 6);
  boltGeo.rotateX(Math.PI / 2);

  for (let i = 0; i < 3; i++) {
    const uVec = beamDirs[i];
    const vVec = beamDirs[(i + 1) % 3];
    const nVec = new THREE.Vector3().crossVectors(uVec, vVec).normalize();
    const basisMat = new THREE.Matrix4().makeBasis(uVec, vVec, nVec);

    const gussetGrp = makeGroup(`gusset_plate_grp_${i + 1}`);
    gussetGrp.position.set(0, L.centerY, 0);
    gussetGrp.quaternion.setFromRotationMatrix(basisMat);
    girderRig.add(gussetGrp);

    const gussetMesh = markNamedPart(makeMesh(`hedgehog_gusset_${i + 1}`, gussetGeo, matGusset));
    gussetGrp.add(gussetMesh);

    const boltCoords = [
      [L.gussetOuter * 0.44, L.gussetOuter * 0.16],
      [L.gussetOuter * 0.72, L.gussetOuter * 0.14],
      [L.gussetOuter * 0.16, L.gussetOuter * 0.44],
      [L.gussetOuter * 0.14, L.gussetOuter * 0.72]
    ];
    for (const [bIdx, [bx, by]] of boltCoords.entries()) {
      const bolt = makeMesh(`gusset_${i + 1}_bolt_${bIdx + 1}`, boltGeo, matSteel);
      bolt.position.set(bx, by, 0);
      gussetGrp.add(bolt);
    }
  }
  gussetGeo.dispose();
  boltGeo.dispose();

  // Rear crane lifting eye-ring for back_34 & top_down mechanical storytelling
  const liftRingGeo = new THREE.TorusGeometry(0.044 * S, 0.011 * S, 8, 14);
  const liftRing = markNamedPart(makeMesh('hedgehog_lifting_eye', liftRingGeo, matSteel));
  liftRing.position.set(0, L.centerY + L.rHub * 0.65, -L.rHub * 0.85);
  liftRing.rotation.x = 0.45;
  girderRig.add(liftRing);
  liftRingGeo.dispose();

  // Apex perimeter strobe beacon with protective cage (localized nightEmissive affordance)
  const beaconMountY = L.centerY + L.rHub * 1.18;
  const beaconPost = makeStrutBetween(
    'beacon_mount_post',
    [0, L.centerY + L.rHub * 0.45, 0],
    [0, beaconMountY, 0],
    [0.024 * S, 0.020 * S],
    matGusset,
    { embed: 0.015 * S, parent: girderRig }
  );
  markNamedPart(beaconPost);

  const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.042 * S, 0.115 * S, 0.010 * S, 1, 2.8));
  const beaconBase = markNamedPart(makeMesh('beacon_housing_base', beaconBaseGeo, matGusset));
  beaconBase.position.set(0, beaconMountY + 0.018 * S, 0);
  girderRig.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconCoreGeo = new THREE.CylinderGeometry(L.rBeacon * 0.56, L.rBeacon * 0.62, 0.068 * S, 10);
  const beaconCore = markNamedPart(makeMesh('beacon_core', beaconCoreGeo, matBeaconCore, false));
  beaconCore.position.set(0, beaconMountY + 0.068 * S, 0);
  girderRig.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconDomeGeo = new THREE.SphereGeometry(L.rBeacon, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62);
  const beaconDome = makeMesh('beacon_glass_dome', beaconDomeGeo, matBeaconGlass, false);
  beaconDome.position.set(0, beaconMountY + 0.062 * S, 0);
  beaconDome.scale.set(1.0, 1.35, 1.0);
  girderRig.add(beaconDome);
  beaconDomeGeo.dispose();

  const cageRingGeo = new THREE.TorusGeometry(L.rBeacon + 0.012 * S, 0.006 * S, 6, 14);
  for (let c = 0; c < 2; c++) {
    const cage = makeMesh(`beacon_guard_arc_${c + 1}`, cageRingGeo, matSteel);
    cage.position.set(0, beaconMountY + 0.064 * S, 0);
    cage.rotation.y = c * (Math.PI / 2) + Math.PI / 4;
    girderRig.add(cage);
  }
  cageRingGeo.dispose();

  // Front-facing tactical hazard warning placard clamped to forward Beam 1
  const signAnchorDist = L.halfLen * 0.44;
  const signPos = new THREE.Vector3(0, L.centerY, 0).addScaledVector(beamDirs[0], signAnchorDist);
  const signGrp = makeGroup('hazard_placard_grp');
  signGrp.position.set(signPos.x, signPos.y + 0.045 * S, signPos.z + L.beamH * 0.62);
  signGrp.rotation.x = -0.22;
  girderRig.add(signGrp);

  const signPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signT, 0.006 * S, 1, 2.8));
  const signPlate = markNamedPart(makeMesh('hazard_warning_placard', signPlateGeo, matGusset));
  signGrp.add(signPlate);
  signPlateGeo.dispose();

  for (const [cIdx, cx] of [-L.signW * 0.28, L.signW * 0.28].entries()) {
    makeStrutBetween(
      `sign_clamp_strut_${cIdx + 1}`,
      [cx, 0, -L.signT * 0.35],
      [cx * 0.35, -0.045 * S, -L.beamH * 0.72],
      0.012 * S,
      matSteel,
      { embed: 0.012 * S, parent: signGrp }
    );
  }

  const matSignDecal = makeCanvasDecal('mat_hedgehog_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8A825';
    ctx2d.fillRect(0, 0, w, h);

    // Black diagonal hazard stripes top & bottom
    ctx2d.fillStyle = '#1E2228';
    const stripeH = Math.round(h * 0.22);
    ctx2d.fillRect(0, 0, w, stripeH);
    ctx2d.fillRect(0, h - stripeH, w, stripeH);
    ctx2d.fillStyle = '#E8A825';
    for (let sx = -h; sx < w + h; sx += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + 22, 0);
      ctx2d.lineTo(sx + 6, stripeH);
      ctx2d.lineTo(sx - 16, stripeH);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.moveTo(sx, h - stripeH);
      ctx2d.lineTo(sx + 22, h - stripeH);
      ctx2d.lineTo(sx + 6, h);
      ctx2d.lineTo(sx - 16, h);
      ctx2d.closePath();
      ctx2d.fill();
    }

    // Inner dark stencil panel
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(18, stripeH + 10, w - 36, h - stripeH * 2 - 20);
    ctx2d.strokeStyle = '#E8A825';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(22, stripeH + 14, w - 44, h - stripeH * 2 - 28);

    ctx2d.fillStyle = '#F5F0E1';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION', w * 0.5, h * 0.44, w - 72);

    ctx2d.fillStyle = '#E8A825';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('ANTI-TANK ZONE', w * 0.5, h * 0.65, w - 72);
  }, { width: 512, height: 256, roughness: 0.48, metalness: 0.12 });

  mountSurfaceDecal('hazard_sign_face_decal', signPlate, matSignDecal, [L.signW * 0.92, L.signH * 0.88], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: signGrp
  });

  // Optional Structure 1: Coiled concertina barbed wire wrapped tightly around the 3 upper beams
  if (L.hasBarbedWire) {
    const wireGrp = makeGroup('barbed_wire_assembly');
    animGroup.add(wireGrp);

    const coilLevels = [
      { frac: 0.30, waveAmp: 0.032 * S, phase: 0.2 },
      { frac: 0.54, waveAmp: 0.038 * S, phase: 1.4 }
    ];
    const barbGeo = new THREE.ConeGeometry(0.009 * S, 0.038 * S, 4);

    for (const [cIdx, cfg] of coilLevels.entries()) {
      const dy = L.halfLen * cfg.frac * L.sinAlpha;
      const rRing = L.halfLen * cfg.frac * L.cosAlpha + L.beamH * 0.46;
      const yBase = L.centerY + dy;
      const pts = [];
      const steps = 36;
      for (let k = 0; k < steps; k++) {
        const t = (k / steps) * Math.PI * 2;
        const rWave = rRing + Math.cos(t * 3) * (0.018 * S);
        const yWave = yBase + Math.sin(t * 3 + cfg.phase) * cfg.waveAmp;
        pts.push([Math.sin(t) * rWave, yWave, Math.cos(t) * rWave]);
      }
      const wireGeo = makeTaperedTube(pts, 0.0095 * S, 42, 6, { closed: true });
      const wireMesh = markNamedPart(makeMesh(`barbed_wire_coil_${cIdx + 1}`, wireGeo, matSteel));
      wireGrp.add(wireMesh);
      wireGeo.dispose();

      // Razor barb spikes along coil
      for (let b = 0; b < 9; b++) {
        const idx = Math.floor((b / 9) * steps);
        const pt = pts[idx];
        const barb = makeMesh(`wire_${cIdx + 1}_barb_${b + 1}`, barbGeo, matSteel, false);
        barb.position.set(pt[0], pt[1], pt[2]);
        barb.rotation.set(0.6 + b * 0.7, b * 1.1, 0.4);
        wireGrp.add(barb);
      }
    }
    barbGeo.dispose();
  }

  // Optional Structure 2: Grounded burlap sandbag nest tucked cleanly in the 3 open ground bays
  if (L.hasSandbags) {
    const bagGrp = makeGroup('sandbag_nest_assembly');
    animGroup.add(bagGrp);

    const bagGeo = makeRoundedBox(L.bagW, L.bagH, L.bagD, 0.048 * S, 2, 2.35);
    const knotGeo = makeRoundedBox(0.045 * S, 0.036 * S, 0.048 * S, 0.014 * S, 1, 2.4);
    const rBagRing = L.halfLen * L.cosAlpha * 0.46;
    const bagGroundY = L.bagH * 0.48;

    // 3 base bays aligned with upper beam azimuths (0, 120, 240 deg) — strictly clear of lower legs (60, 180, 300 deg)
    for (let i = 0; i < 3; i++) {
      const bayAng = i * (Math.PI * 2 / 3);
      const tiltMicro = (rand() - 0.5) * 0.06;
      const bx = Math.sin(bayAng) * rBagRing;
      const bz = Math.cos(bayAng) * rBagRing;

      const bag = markNamedPart(makeMesh(`sandbag_base_${i + 1}`, bagGeo, matSandbag));
      bag.position.set(bx, bagGroundY, bz);
      bag.rotation.set(tiltMicro, bayAng + (rand() - 0.5) * 0.14, (rand() - 0.5) * 0.05);
      bagGrp.add(bag);

      const knot = makeMesh(`sandbag_knot_${i + 1}`, knotGeo, matSandbag);
      knot.position.set(bx + Math.cos(bayAng) * (L.bagW * 0.48), bagGroundY, bz - Math.sin(bayAng) * (L.bagW * 0.48));
      knot.rotation.y = bayAng;
      bagGrp.add(knot);
    }

    // Second stacked course tucked on top of the front & side bays
    for (const [tIdx, bayAng] of [0.16, -0.18, Math.PI * 2 / 3].entries()) {
      const rTop = rBagRing * (tIdx < 2 ? 0.88 : 0.92);
      const bx = Math.sin(bayAng) * rTop;
      const bz = Math.cos(bayAng) * rTop;
      const topBag = makeMesh(`sandbag_upper_${tIdx + 1}`, bagGeo, matSandbag);
      topBag.position.set(bx, bagGroundY + L.bagH * 0.84, bz);
      topBag.rotation.set((rand() - 0.5) * 0.06, bayAng + 0.12 * (tIdx - 1), (rand() - 0.5) * 0.06);
      topBag.scale.set(0.92, 0.92, 0.92);
      bagGrp.add(topBag);
    }

    bagGeo.dispose();
    knotGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, beaconMountY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, L.centerY * 0.85, L.halfLen * L.cosAlpha * 0.72], [0, 0, 0], {
    accepts: ['vfx_impact', 'prop_small']
  });

  addAutoCollider(girderRig, {
    name: 'col_hedgehog_barricade',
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