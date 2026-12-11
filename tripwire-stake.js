// Asset: tripwire_stake | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Kinetic tripwire trigger stake with spring-loaded release lever, wire spool,
// optional twin anchor peg + catenary cable, and optional brass alarm bell.

export const meta = {
  id: 'tripwire_stake',
  name: 'Tripwire Stake',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trigger', 'trap_mechanism', 'customizable_colorway'],
  sceneTags: ['trap', 'tripwire', 'stake', 'trigger', 'tactical', 'camp', 'dungeon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top iron cap of the primary stake for attaching signal flares or status markers',
    slot_1: 'Tip of the articulated trigger lever arm for custom release pins or glow charms',
    slot_2: 'Side wire guide eyelet for extending chained tripwire segments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ranger_oak',
      options: ['ranger_oak', 'tactical_steel', 'dungeon_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stakeHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.55,
      max: 1.05,
      step: 0.05
    },
    hasTwinAnchor: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasAlarmPayload: {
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
      label: 'Ranger Perimeter Stake',
      values: { colorway: 'ranger_oak', accentColor: '', stakeHeight: 0.78, hasTwinAnchor: true, hasAlarmPayload: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Solo Dungeon Stake',
      values: { colorway: 'dungeon_iron', accentColor: '', stakeHeight: 0.55, hasTwinAnchor: false, hasAlarmPayload: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Tactical Tripwire',
      values: { colorway: 'tactical_steel', accentColor: '', stakeHeight: 1.05, hasTwinAnchor: true, hasAlarmPayload: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Tripped Night Beacon',
      values: { colorway: 'tactical_steel', accentColor: '#00E5FF', stakeHeight: 0.85, hasTwinAnchor: true, hasAlarmPayload: true, openAmount: 1.0, nightMode: true }
    },
    alt_silhouette: {
      label: 'Standalone Bell Trap',
      values: { colorway: 'dungeon_iron', accentColor: '#FF9E2C', stakeHeight: 0.72, hasTwinAnchor: false, hasAlarmPayload: true, openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'spring_bear_trap',
    'pressure_plate_switch',
    'signal_flare_canister',
    'wooden_barricade_stake'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ranger_oak', 'tactical_steel', 'dungeon_iron'], 'ranger_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stakeHeight = clamp(options.stakeHeight, 0.55, 1.05, 0.78);
  const hasTwinAnchor = options.hasTwinAnchor !== undefined ? Boolean(options.hasTwinAnchor) : true;
  const hasAlarmPayload = options.hasAlarmPayload !== undefined ? Boolean(options.hasAlarmPayload) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, stakeHeight, hasTwinAnchor, hasAlarmPayload, openAmount, nightMode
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
    ranger_oak:     { post: '#8C5B34', earth: '#6D5B47', iron: '#3B424C', brass: '#D4A24C', cloth: '#C93B4B', beacon: '#FF9E2C' },
    tactical_steel: { post: '#4D594A', earth: '#5F5A4E', iron: '#343B44', brass: '#C79B44', cloth: '#D97B29', beacon: '#00E5FF' },
    dungeon_iron:   { post: '#5A4638', earth: '#5D636E', iron: '#2F3540', brass: '#B8893E', cloth: '#8E2F3D', beacon: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.ranger_oak;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = stakeHeight / 0.78;
  const postW = 0.115 * S;
  const postD = 0.115 * S;
  const moundR = 0.175 * S;
  const moundH = 0.078 * S;
  const wireSpan = hasTwinAnchor ? 0.68 * S : 0;
  const mainX = hasTwinAnchor ? -wireSpan * 0.42 : 0;
  const pegX = hasTwinAnchor ? wireSpan * 0.58 : 0;
  const pegH = stakeHeight * 0.54;
  const pegW = 0.076 * S;
  const wireY = stakeHeight * 0.34;
  const triggerY = stakeHeight * 0.66;
  const plaqueW = postW * 0.88;
  const plaqueH = 0.095 * S;
  const L = strictLayout({
    S, stakeHeight, postW, postD, moundR, moundH,
    wireSpan, mainX, pegX, pegH, pegW, wireY, triggerY, plaqueW, plaqueH
  });

  const matPost = makeMat('mat_stake_post', 'wood_natural', {
    color: pal.post,
    roughness: colorway === 'tactical_steel' ? 0.58 : 0.76,
    metalness: colorway === 'tactical_steel' ? 0.24 : 0.03,
    microTexture: true,
    microKind: colorway === 'tactical_steel' ? 'metal' : 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matEarth = makeMat('mat_stake_earth', 'stone_mineral', {
    color: pal.earth,
    roughness: 0.89,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matIron = makeMat('mat_stake_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.55,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_stake_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_stake_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBeacon = makeMat('mat_stake_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ranger_oak;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_stake_post) matByName.mat_stake_post.color.set(p.post);
    if (matByName.mat_stake_earth) matByName.mat_stake_earth.color.set(p.earth);
    if (matByName.mat_stake_iron) matByName.mat_stake_iron.color.set(p.iron);
    if (matByName.mat_stake_brass) matByName.mat_stake_brass.color.set(p.brass);
    if (matByName.mat_stake_cloth) matByName.mat_stake_cloth.color.set(p.cloth);
    if (matByName.mat_stake_beacon) {
      matByName.mat_stake_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_stake_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_stake_beacon, bHex, 1.45);
    }
  });

  // 1. Grounded Earthen Mound & Base Hardware (y >= 0 strictly)
  const moundGeo = makeLatheProfile([
    [0, 0],
    [L.moundR, 0],
    [L.moundR * 0.94, L.moundH * 0.36],
    [L.moundR * 0.68, L.moundH * 0.82],
    [L.moundR * 0.36, L.moundH],
    [0, L.moundH]
  ], 14);
  const mainMound = markNamedPart(makeMesh('earth_mound_main', moundGeo, matEarth));
  mainMound.position.set(L.mainX, 0, 0);
  animGroup.add(mainMound);
  moundGeo.dispose();

  const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.036 * L.S, 0)));
  for (const [si, ang, dist, scY] of [[1, 0.55, 0.135, 0.62], [2, 2.55, 0.142, 0.56], [3, -1.35, 0.138, 0.66]]) {
    const st = makeMesh(`anchor_stone_${si}`, stoneGeo, matEarth);
    st.scale.set(1.15, scY, 0.92);
    st.position.set(L.mainX + Math.cos(ang) * dist * L.S, 0.022 * L.S, Math.sin(ang) * dist * L.S);
    st.rotation.set(0.12 * si, ang, -0.08 * si);
    animGroup.add(st);
  }
  stoneGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.postW * 0.82, 0],
    [L.postW * 0.82, 0.028 * L.S],
    [L.postW * 0.68, 0.044 * L.S],
    [L.postW * 0.64, 0.085 * L.S],
    [0, 0.085 * L.S]
  ], 12));
  const baseCollar = markNamedPart(makeMesh('stake_base_collar', collarGeo, matIron));
  baseCollar.position.set(L.mainX, L.moundH * 0.52, 0);
  animGroup.add(baseCollar);
  collarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.011 * L.S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const rv = makeMesh(`base_collar_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(
      L.mainX + Math.cos(a) * L.postW * 0.72,
      L.moundH * 0.52 + 0.032 * L.S,
      Math.sin(a) * L.postW * 0.72
    );
    animGroup.add(rv);
  }

  // 2. Primary Driven Stake Post, Iron Cap, Binding Bands & Rear Brace
  const postGeo = makeRoundedBox(L.postW, L.stakeHeight, L.postD, 0.018 * L.S, {
    segments: 2,
    smoothness: roleProfile.smoothness,
    taper: 0.86,
    taperAnchor: 'bottom'
  });
  const mainPost = markNamedPart(makeMesh('stake_post', postGeo, matPost));
  mainPost.position.set(L.mainX, L.stakeHeight * 0.5 + 0.012 * L.S, 0);
  animGroup.add(mainPost);
  postGeo.dispose();

  const capW = L.postW * 0.96;
  const capH = 0.056 * L.S;
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(capW, capH, capW, 0.014 * L.S, {
    segments: 2, smoothness: 2.3, taper: 0.88, taperAnchor: 'bottom'
  }));
  const ironCap = markNamedPart(makeMesh('stake_iron_cap', capGeo, matIron));
  ironCap.position.set(L.mainX, L.stakeHeight + 0.016 * L.S, 0);
  animGroup.add(ironCap);
  capGeo.dispose();

  for (const [bi, frac, bScale] of [[1, 0.48, 1.01], [2, 0.82, 0.96]]) {
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.postW * bScale + 0.014 * L.S,
      0.032 * L.S,
      L.postD * bScale + 0.014 * L.S,
      0.008 * L.S,
      1, 2.8
    ));
    const band = makeMesh(`stake_band_${bi}`, bandGeo, matIron);
    band.position.set(L.mainX, L.stakeHeight * frac, 0);
    animGroup.add(band);
    bandGeo.dispose();

    const br = makeMesh(`stake_band_rivet_${bi}`, rivetGeo, matBrass);
    br.position.set(L.mainX, L.stakeHeight * frac, -(L.postD * bScale * 0.5 + 0.012 * L.S));
    animGroup.add(br);
  }

  // Rear stabilizer peg + tension brace strut (back_34 detail)
  const rearPegZ = -0.21 * L.S;
  const rearPegGeo = makeRoundedBox(0.056 * L.S, 0.16 * L.S, 0.056 * L.S, 0.010 * L.S, {
    segments: 1, smoothness: 2.4, taper: 0.82, taperAnchor: 'bottom'
  });
  const rearPeg = markNamedPart(makeMesh('rear_brace_peg', rearPegGeo, matPost));
  rearPeg.position.set(L.mainX, 0.085 * L.S, rearPegZ);
  rearPeg.rotation.x = 0.24;
  animGroup.add(rearPeg);
  rearPegGeo.dispose();

  makeStrutBetween(
    'rear_brace_strut',
    [L.mainX, L.stakeHeight * 0.48, -L.postD * 0.42],
    [L.mainX, 0.115 * L.S, rearPegZ + 0.012 * L.S],
    [0.016 * L.S, 0.016 * L.S],
    matIron,
    { embed: 0.016 * L.S, radialSeg: 8, parent: animGroup }
  );

  // 3. Side Wire Spool (-X side) & Wire Guide Eyelet (+X side)
  const spoolX = L.mainX - L.postW * 0.5 - 0.034 * L.S;
  const spoolY = L.stakeHeight * 0.43;
  const rSpoolFlange = 0.056 * L.S;
  const spoolGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.032 * L.S],
    [rSpoolFlange, -0.032 * L.S],
    [rSpoolFlange, -0.020 * L.S],
    [0.024 * L.S, -0.018 * L.S],
    [0.024 * L.S, 0.018 * L.S],
    [rSpoolFlange, 0.020 * L.S],
    [rSpoolFlange, 0.032 * L.S],
    [0, 0.032 * L.S]
  ], 14));
  const spoolMesh = markNamedPart(makeMesh('wire_spool_body', spoolGeo, matBrass));
  spoolMesh.rotation.z = Math.PI * 0.5;
  spoolMesh.position.set(spoolX, spoolY, 0);
  animGroup.add(spoolMesh);
  spoolGeo.dispose();

  const coilGeo = new THREE.CylinderGeometry(0.038 * L.S, 0.038 * L.S, 0.036 * L.S, 12);
  const spoolCoil = makeMesh('wire_spool_coil', coilGeo, matCloth);
  spoolCoil.rotation.z = Math.PI * 0.5;
  spoolCoil.position.set(spoolX, spoolY, 0);
  animGroup.add(spoolCoil);
  coilGeo.dispose();

  const crankGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * L.S, 0.068 * L.S, 0.018 * L.S, 0.005 * L.S, 1, 2.8));
  const spoolCrank = makeMesh('wire_spool_crank', crankGeo, matIron);
  spoolCrank.position.set(spoolX - 0.038 * L.S, spoolY + 0.022 * L.S, 0);
  animGroup.add(spoolCrank);
  crankGeo.dispose();

  const rEyelet = 0.024 * L.S;
  const eyeletGeo = new THREE.TorusGeometry(rEyelet, 0.008 * L.S, 8, 14);
  const guideEyelet = markNamedPart(makeMesh('wire_guide_eyelet', eyeletGeo, matBrass));
  guideEyelet.position.set(L.mainX + L.postW * 0.5 + rEyelet * 0.72, L.wireY, 0);
  animGroup.add(guideEyelet);

  // 4. Front Hazard Stencil Plaque + Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.016 * L.S, 0.005 * L.S, 1, 2.8));
  const warningPlaque = markNamedPart(makeMesh('warning_plaque', plaqueGeo, matIron));
  warningPlaque.position.set(L.mainX, L.stakeHeight * 0.30, L.postD * 0.5 + 0.006 * L.S);
  animGroup.add(warningPlaque);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_stake_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x - h + 18, h);
      ctx2d.lineTo(x - h, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(20, 22, w - 40, h - 44);
    ctx2d.strokeStyle = '#E6A82E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(20, 22, w - 40, h - 44);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TRIP', w * 0.5, h * 0.52, w - 56);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });

  mountSurfaceDecal('warning_plaque_decal', warningPlaque, matPlaqueDecal, [L.plaqueW * 0.88, L.plaqueH * 0.82], {
    face: '+z',
    surfaceOffset: 0.0045 * L.S,
    parent: animGroup
  });

  // 5. Articulated Kinetic Trigger Mechanism (lever_pivot — Zeroed Rest Pose)
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * L.S, 0.088 * L.S, 0.056 * L.S, 0.010 * L.S, 1, 2.8));
  const clevisBase = markNamedPart(makeMesh('trigger_clevis_base', clevisGeo, matIron));
  clevisBase.position.set(L.mainX, L.triggerY, L.postD * 0.5 + 0.014 * L.S);
  animGroup.add(clevisBase);
  clevisGeo.dispose();

  const pivotPinGeo = new THREE.CylinderGeometry(0.012 * L.S, 0.012 * L.S, 0.084 * L.S, 10);
  const pivotPin = makeMesh('trigger_pivot_pin', pivotPinGeo, matBrass);
  pivotPin.rotation.z = Math.PI * 0.5;
  pivotPin.position.set(L.mainX, L.triggerY, L.postD * 0.5 + 0.028 * L.S);
  animGroup.add(pivotPin);
  pivotPinGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal(
    'lever_pivot',
    animGroup,
    [L.mainX, L.triggerY, L.postD * 0.5 + 0.028 * L.S],
    {
      role: 'trigger_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-75, 15] },
      defaultOpenRatio: openAmount
    }
  ));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', {
    rot: [-openAmount * 1.15, 0, 0]
  });

  const armPts = [
    [-0.010 * L.S, -0.016 * L.S],
    [0.135 * L.S, 0.012 * L.S],
    [0.145 * L.S, 0.036 * L.S],
    [-0.010 * L.S, 0.022 * L.S]
  ];
  const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, 0.028 * L.S, 0.005 * L.S, {
    axis: 'x', cornerRadius: 0.006 * L.S, bevelSegments: 1
  }));
  const leverArm = markNamedPart(makeMesh('trigger_lever_arm', armGeo, matBrass));
  leverArm.position.set(0, 0, 0);
  leverOffset.add(leverArm);
  armGeo.dispose();

  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * L.S, 0.044 * L.S, 0.048 * L.S, 0.012 * L.S, 2, 2.4));
  const releaseGrip = markNamedPart(makeMesh('trigger_release_grip', gripGeo, matCloth));
  releaseGrip.position.set(0, 0.026 * L.S, 0.138 * L.S);
  leverOffset.add(releaseGrip);
  gripGeo.dispose();

  const springPts = [];
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const ang = t * Math.PI * 6;
    springPts.push([
      Math.cos(ang) * 0.016 * L.S,
      -0.012 * L.S + Math.sin(ang) * 0.012 * L.S,
      0.022 * L.S + t * 0.072 * L.S
    ]);
  }
  const springGeo = makeTaperedTube(springPts, 0.0045 * L.S, 18, 6);
  const tensionSpring = makeMesh('trigger_tension_spring', springGeo, matIron);
  leverOffset.add(tensionSpring);
  springGeo.dispose();

  const housingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.026 * L.S, 0],
    [0.024 * L.S, 0.022 * L.S],
    [0, 0.022 * L.S]
  ], 10));
  const beaconHousing = makeMesh('trigger_beacon_housing', housingGeo, matIron);
  beaconHousing.position.set(0, 0.022 * L.S, 0.068 * L.S);
  leverOffset.add(beaconHousing);
  housingGeo.dispose();

  const beaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * L.S, 0)));
  const beaconGem = markNamedPart(makeMesh('trigger_beacon_gem', beaconGeo, matBeacon, false));
  beaconGem.position.set(0, 0.052 * L.S, 0.068 * L.S);
  leverOffset.add(beaconGem);
  beaconGeo.dispose();

  // 6. Optional Brass Alarm Bell Payload (-X Upper Side)
  if (hasAlarmPayload) {
    const bellX = L.mainX - L.postW * 0.5 - 0.105 * L.S;
    const bellTopY = L.stakeHeight * 0.84;

    makeStrutBetween(
      'alarm_bracket_strut',
      [L.mainX - L.postW * 0.35, L.stakeHeight * 0.78, 0],
      [bellX, bellTopY + 0.018 * L.S, 0],
      [0.013 * L.S, 0.013 * L.S],
      matIron,
      { embed: 0.015 * L.S, radialSeg: 8, parent: animGroup }
    );

    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.064 * L.S, 0],
      [0.058 * L.S, 0.016 * L.S],
      [0.044 * L.S, 0.058 * L.S],
      [0.036 * L.S, 0.095 * L.S],
      [0.018 * L.S, 0.112 * L.S],
      [0, 0.116 * L.S]
    ], 14));
    const alarmBell = markNamedPart(makeMesh('alarm_bell_body', bellGeo, matBrass));
    alarmBell.position.set(bellX, bellTopY - 0.108 * L.S, 0);
    animGroup.add(alarmBell);
    bellGeo.dispose();

    const clapperGeo = new THREE.SphereGeometry(0.018 * L.S, 8, 6);
    const bellClapper = makeMesh('alarm_bell_clapper', clapperGeo, matIron);
    bellClapper.position.set(bellX, bellTopY - 0.114 * L.S, 0);
    animGroup.add(bellClapper);
    clapperGeo.dispose();

    const bellBeaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * L.S, 0)));
    const bellBeacon = makeMesh('alarm_bell_beacon', bellBeaconGeo, matBeacon, false);
    bellBeacon.position.set(bellX, bellTopY + 0.026 * L.S, 0);
    animGroup.add(bellBeacon);
    bellBeaconGeo.dispose();
  }

  // 7. Optional Twin Anchor Peg, Catenary Tripwire & Hanging Warning Pennant
  let pegGroup = null;
  if (hasTwinAnchor) {
    const pegMoundR = 0.125 * L.S;
    const pegMoundH = 0.056 * L.S;
    const pegMoundGeo = makeLatheProfile([
      [0, 0],
      [pegMoundR, 0],
      [pegMoundR * 0.90, pegMoundH * 0.42],
      [pegMoundR * 0.56, pegMoundH * 0.88],
      [0, pegMoundH]
    ], 12);
    const pegMound = makeMesh('earth_mound_anchor', pegMoundGeo, matEarth);
    pegMound.position.set(L.pegX, 0, 0);
    animGroup.add(pegMound);
    pegMoundGeo.dispose();

    const pegGeo = makeRoundedBox(L.pegW, L.pegH, L.pegW, 0.012 * L.S, {
      segments: 2, smoothness: roleProfile.smoothness, taper: 0.84, taperAnchor: 'bottom'
    });
    const anchorPeg = markNamedPart(makeMesh('anchor_peg_post', pegGeo, matPost));
    anchorPeg.position.set(L.pegX, L.pegH * 0.5 + 0.010 * L.S, 0);
    anchorPeg.rotation.z = -0.05 + (rand() - 0.5) * 0.03;
    animGroup.add(anchorPeg);
    pegGroup = anchorPeg;
    pegGeo.dispose();

    const pegCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pegW * 0.96, 0.038 * L.S, L.pegW * 0.96, 0.010 * L.S, 1, 2.8));
    const pegCap = makeMesh('anchor_peg_cap', pegCapGeo, matIron);
    pegCap.position.set(L.pegX + 0.010 * L.S, L.pegH + 0.012 * L.S, 0);
    animGroup.add(pegCap);
    pegCapGeo.dispose();

    const pegEyelet = makeMesh('anchor_peg_eyelet', eyeletGeo, matBrass);
    pegEyelet.position.set(L.pegX - L.pegW * 0.5 - rEyelet * 0.65, L.wireY, 0);
    animGroup.add(pegEyelet);

    const wStartX = L.mainX + L.postW * 0.5 + rEyelet * 0.72;
    const wEndX = L.pegX - L.pegW * 0.5 - rEyelet * 0.65;
    const wireSag = openAmount > 0.4 ? 0.075 * L.S : 0.022 * L.S;
    const wirePts = [];
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      const x = wStartX + (wEndX - wStartX) * t;
      const sag = Math.sin(t * Math.PI) * wireSag;
      wirePts.push([x, L.wireY - sag, 0]);
    }
    const wireGeo = makeTaperedTube(wirePts, 0.0055 * L.S, 14, 6);
    const tripwireCable = markNamedPart(makeMesh('tripwire_cable', wireGeo, matBrass));
    animGroup.add(tripwireCable);
    wireGeo.dispose();

    const midX = (wStartX + wEndX) * 0.5;
    const midY = L.wireY - wireSag;
    const pennantPts = [
      [-0.044 * L.S, 0],
      [0.044 * L.S, 0],
      [0, -0.095 * L.S]
    ];
    const pennantGeo = makeBeveledExtrude(pennantPts, 0.008 * L.S, 0.002 * L.S, {
      axis: 'z', cornerRadius: 0.004 * L.S, bevelSegments: 1
    });
    const warningPennant = markNamedPart(makeMesh('tripwire_warning_pennant', pennantGeo, matCloth));
    warningPennant.position.set(midX, midY - 0.004 * L.S, 0);
    animGroup.add(warningPennant);
    pennantGeo.dispose();
  }

  eyeletGeo.dispose();
  rivetGeo.dispose();

  // 8. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [L.mainX, L.stakeHeight + 0.044 * L.S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', leverOffset, [0, 0.026 * L.S, 0.162 * L.S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [L.mainX + L.postW * 0.5 + rEyelet * 1.15, L.wireY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['vfx_trail', 'prop_small']
  });

  addAutoCollider([mainMound, mainPost, ironCap, clevisBase], {
    name: 'col_tripwire_main_stake',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  if (pegGroup) {
    addAutoCollider(pegGroup, {
      name: 'col_tripwire_anchor_peg',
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