// Asset: gym_kettlebell | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'gym_kettlebell',
  name: 'Competition Kettlebell',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'gym_equipment', 'liftable_weight', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'kettlebell', 'weight', 'training', 'equipment', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    grip_handle: 'Top center of the arched steel handle for character hand grip or strap attachment',
    base_dock: 'Bottom center resting pad for gym floor mat or rack cradle alignment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'competition_red',
      options: ['competition_red', 'cast_iron', 'pro_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    weightTier: {
      type: 'number',
      group: 'proportion',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasRubberBase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGymStand: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: '16kg Competition Kettlebell',
      values: { colorway: 'competition_red', accentColor: '', weightTier: 2, hasRubberBase: true, hasGymStand: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: '12kg Raw Cast Iron',
      values: { colorway: 'cast_iron', accentColor: '', weightTier: 1, hasRubberBase: false, hasGymStand: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: '24kg Pro Cradle Set',
      values: { colorway: 'pro_cobalt', accentColor: '', weightTier: 3, hasRubberBase: true, hasGymStand: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Smart Gym Night Pulse',
      values: { colorway: 'cast_iron', accentColor: '#00E5FF', weightTier: 2, hasRubberBase: true, hasGymStand: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: '24kg Heavy Bare Bell',
      values: { colorway: 'competition_red', accentColor: '#FF9E2C', weightTier: 3, hasRubberBase: false, hasGymStand: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gym_dumbbell_rack',
    'gym_weight_bench',
    'gym_barbell_olympic',
    'gym_rubber_floor_mat'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['competition_red', 'cast_iron', 'pro_cobalt'], 'competition_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const weightTier = clampInt(options.weightTier, 1, 3, 2);
  const hasRubberBase = options.hasRubberBase !== undefined ? Boolean(options.hasRubberBase) : true;
  const hasGymStand = options.hasGymStand !== undefined ? Boolean(options.hasGymStand) : false;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, weightTier, hasRubberBase, hasGymStand, nightMode, scale: S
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
    competition_red: { body: '#C93B4B', band: '#FFF6E5', steel: '#B8C4D0', brass: '#D4A24C', rubber: '#262B32', stand: '#3A414A', led: '#FF9E2C' },
    cast_iron:       { body: '#3A414A', band: '#D4A24C', steel: '#9AA6B4', brass: '#C9963E', rubber: '#1F2329', stand: '#2E333B', led: '#00E5FF' },
    pro_cobalt:      { body: '#2F6FD6', band: '#F2B83B', steel: '#C2CDD8', brass: '#E0AE52', rubber: '#232830', stand: '#353C46', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.competition_red;
  const ledHex = resolveHex(accentColor, pal.led);

  const tierScale = weightTier === 1 ? 0.88 : (weightTier === 3 ? 1.12 : 1.0);
  const weightKg = weightTier === 1 ? 12 : (weightTier === 3 ? 24 : 16);
  const weightLb = weightTier === 1 ? 26 : (weightTier === 3 ? 53 : 35);

  const rBell = 0.118 * tierScale * S;
  const bellH = rBell * 1.82;
  const standH = hasGymStand ? 0.072 * S : 0;
  const rubberLift = hasRubberBase ? 0.016 * S : 0;
  const bellBaseY = standH + rubberLift;
  const bellCenterY = bellBaseY + bellH * 0.46;
  const handleSpanX = rBell * 0.74;
  const handleTopY = bellBaseY + bellH + 0.118 * S;
  const rHandle = 0.0195 * S;
  const rMedallion = rBell * 0.44;
  const rCollar = rBell * 0.48;
  const standW = rBell * 2.55;
  const standD = rBell * 2.55;

  const L = strictLayout({
    S, tierScale, weightTier, weightKg, weightLb,
    rBell, bellH, standH, rubberLift, bellBaseY, bellCenterY,
    handleSpanX, handleTopY, rHandle, rMedallion, rCollar, standW, standD
  });

  const matBody = makeMat('mat_kb_body', 'primary_surface', {
    color: pal.body,
    roughness: colorway === 'cast_iron' ? 0.56 : 0.44,
    metalness: colorway === 'cast_iron' ? 0.36 : 0.18,
    hdrMetalness: colorway === 'cast_iron' ? 0.68 : 0.32,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matBand = makeMat('mat_kb_band', 'secondary_trim', {
    color: pal.band,
    roughness: 0.42,
    metalness: 0.06
  });
  const matSteel = makeMat('mat_kb_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_kb_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_kb_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matKnurl = makeMat('mat_kb_knurl', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.82,
    metalness: 0.08,
    microKind: 'knurled_grip'
  });
  const matStand = makeMat('mat_kb_stand', 'metal_hardware', {
    color: pal.stand,
    roughness: 0.38,
    metalness: 0.50,
    hdrMetalness: 0.82,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matLed = makeMat('mat_kb_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.competition_red;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_kb_body) {
      matByName.mat_kb_body.color.set(p.body);
      setBasePbr(matByName.mat_kb_body, {
        roughness: applied.colorway === 'cast_iron' ? 0.56 : 0.44,
        metalness: applied.colorway === 'cast_iron' ? 0.36 : 0.18,
        hdrMetalness: applied.colorway === 'cast_iron' ? 0.68 : 0.32
      });
    }
    if (matByName.mat_kb_band) matByName.mat_kb_band.color.set(p.band);
    if (matByName.mat_kb_steel) matByName.mat_kb_steel.color.set(p.steel);
    if (matByName.mat_kb_brass) matByName.mat_kb_brass.color.set(p.brass);
    if (matByName.mat_kb_rubber) matByName.mat_kb_rubber.color.set(p.rubber);
    if (matByName.mat_kb_knurl) matByName.mat_kb_knurl.color.set(p.rubber);
    if (matByName.mat_kb_stand) matByName.mat_kb_stand.color.set(p.stand);
    if (matByName.mat_kb_led) {
      matByName.mat_kb_led.color.set(lHex);
      setDayEmissive(matByName.mat_kb_led, lHex, 0.18);
      setNightEmissive(matByName.mat_kb_led, lHex, 1.40);
    }
  });

  // 1. Primary Sculpted Bell Body (watertight lathe)
  const bellGeo = makeLatheProfile([
    [0, 0],
    [L.rBell * 0.64, 0],
    [L.rBell * 0.72, L.bellH * 0.04],
    [L.rBell * 0.88, L.bellH * 0.16],
    [L.rBell * 0.98, L.bellH * 0.32],
    [L.rBell, L.bellH * 0.46],
    [L.rBell * 0.97, L.bellH * 0.62],
    [L.rBell * 0.86, L.bellH * 0.78],
    [L.rBell * 0.68, L.bellH * 0.91],
    [L.rBell * 0.52, L.bellH * 0.98],
    [L.rBell * 0.46, L.bellH],
    [0, L.bellH]
  ], 22);
  const bellMesh = markNamedPart(makeMesh('kb_bell_body', bellGeo, matBody));
  bellMesh.position.set(0, L.bellBaseY, 0);
  animGroup.add(bellMesh);
  bellGeo.dispose();

  // Machined steel bottom sole plate
  const soleGeo = makeLatheProfile([
    [0, 0],
    [L.rBell * 0.60, 0],
    [L.rBell * 0.62, 0.010 * S],
    [0, 0.010 * S]
  ], 18);
  const soleMesh = makeMesh('kb_bottom_pad_plate', soleGeo, matSteel);
  soleMesh.position.set(0, L.bellBaseY - 0.002 * S, 0);
  animGroup.add(soleMesh);
  soleGeo.dispose();

  // Competition waist stripe ring (stepped cleanly outside equator)
  const bandGeo = makeLatheProfile([
    [L.rBell * 0.92, L.bellH * 0.39],
    [L.rBell + 0.0048 * S, L.bellH * 0.40],
    [L.rBell + 0.0055 * S, L.bellH * 0.46],
    [L.rBell + 0.0048 * S, L.bellH * 0.52],
    [L.rBell * 0.92, L.bellH * 0.53],
    [L.rBell * 0.92, L.bellH * 0.39]
  ], 22);
  const bandMesh = markNamedPart(makeMesh('kb_belly_band', bandGeo, matBand));
  bandMesh.position.set(0, L.bellBaseY, 0);
  animGroup.add(bandMesh);
  bandGeo.dispose();

  // Upper machined shoulder collar + recessed smart LED ring + top brand cap
  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rCollar * 1.06, 0],
    [L.rCollar * 1.02, 0.016 * S],
    [L.rCollar * 0.86, 0.022 * S],
    [0, 0.022 * S]
  ], 18);
  const collarMesh = markNamedPart(makeMesh('kb_shoulder_collar', collarGeo, matSteel));
  collarMesh.position.set(0, L.bellBaseY + L.bellH - 0.006 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(L.rCollar * 0.94, 0.0042 * S, 8, 22);
  const ledRingMesh = markNamedPart(makeMesh('kb_smart_led_ring', ledRingGeo, matLed, false));
  ledRingMesh.rotation.x = Math.PI * 0.5;
  ledRingMesh.position.set(0, L.bellBaseY + L.bellH + 0.011 * S, 0);
  animGroup.add(ledRingMesh);
  ledRingGeo.dispose();

  const topCapGeo = makeLatheProfile([
    [0, 0],
    [L.rCollar * 0.58, 0],
    [L.rCollar * 0.52, 0.010 * S],
    [L.rCollar * 0.30, 0.012 * S],
    [L.rCollar * 0.24, 0.007 * S],
    [0, 0.007 * S]
  ], 16);
  const topCapMesh = makeMesh('kb_top_brand_cap', topCapGeo, matBrass);
  topCapMesh.position.set(0, L.bellBaseY + L.bellH + 0.012 * S, 0);
  animGroup.add(topCapMesh);
  topCapGeo.dispose();

  // 2. Ergonomic Competition Steel Handle Arch + Knurled Grip + Horn Hardware
  const handlePts = [
    [-L.handleSpanX * 0.90, L.bellBaseY + L.bellH * 0.74, 0],
    [-L.handleSpanX * 0.98, L.bellBaseY + L.bellH * 0.98, 0],
    [-L.handleSpanX * 1.04, L.handleTopY - 0.032 * S, 0],
    [-L.handleSpanX * 0.78, L.handleTopY, 0],
    [0, L.handleTopY + 0.004 * S, 0],
    [L.handleSpanX * 0.78, L.handleTopY, 0],
    [L.handleSpanX * 1.04, L.handleTopY - 0.032 * S, 0],
    [L.handleSpanX * 0.98, L.bellBaseY + L.bellH * 0.98, 0],
    [L.handleSpanX * 0.90, L.bellBaseY + L.bellH * 0.74, 0]
  ];
  const handleRadii = [
    L.rHandle * 1.18, L.rHandle * 1.08, L.rHandle * 1.02, L.rHandle,
    L.rHandle, L.rHandle, L.rHandle * 1.02, L.rHandle * 1.08, L.rHandle * 1.18
  ];
  const handleGeo = makeTaperedTube(handlePts, handleRadii, 24, 12, { capEnds: true });
  const handleMesh = markNamedPart(makeMesh('kb_handle_arch', handleGeo, matSteel));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const gripGeo = makeTaperedTube(
    [
      [-L.handleSpanX * 0.62, L.handleTopY + 0.001 * S, 0],
      [0, L.handleTopY + 0.004 * S, 0],
      [L.handleSpanX * 0.62, L.handleTopY + 0.001 * S, 0]
    ],
    [L.rHandle + 0.0042 * S, L.rHandle + 0.0048 * S, L.rHandle + 0.0042 * S],
    10, 12, { capEnds: true }
  );
  const gripMesh = markNamedPart(makeMesh('kb_handle_grip_sleeve', gripGeo, matKnurl));
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const hornFlangeGeo = makeLatheProfile([
    [0, 0],
    [L.rHandle * 1.72, 0],
    [L.rHandle * 1.62, 0.016 * S],
    [L.rHandle * 1.24, 0.026 * S],
    [0, 0.026 * S]
  ], 14);
  const tapeRingGeo = new THREE.TorusGeometry(L.rHandle * 1.06, 0.0052 * S, 8, 16);
  const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.8));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const flange = makeMesh(`kb_horn_flange_${tag}`, hornFlangeGeo, matStand);
    flange.position.set(sgn * L.handleSpanX * 0.94, L.bellBaseY + L.bellH * 0.84, 0);
    flange.rotation.z = -sgn * 0.24;
    animGroup.add(flange);

    const tapeRing = makeMesh(`kb_handle_tape_ring_${tag}`, tapeRingGeo, matBand);
    tapeRing.rotation.x = Math.PI * 0.5;
    tapeRing.rotation.y = sgn * 0.10;
    tapeRing.position.set(sgn * L.handleSpanX * 1.01, L.bellBaseY + L.bellH + 0.036 * S, 0);
    animGroup.add(tapeRing);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`kb_horn_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sgn * L.handleSpanX * 0.92, L.bellBaseY + L.bellH * 0.88, sz * L.rHandle * 1.18);
      bolt.rotation.z = -sgn * 0.24;
      animGroup.add(bolt);
    }

    // Ergonomic forearm-rest sculpted side boss on ±X flanks
    const sideBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, L.bellH * 0.34, L.rBell * 0.56, 0.007 * S, 2, 2.5));
    const sideBoss = makeMesh(`kb_side_rib_${tag}`, sideBossGeo, matBody);
    sideBoss.position.set(sgn * (L.rBell - 0.002 * S), L.bellCenterY, 0);
    animGroup.add(sideBoss);
    sideBossGeo.dispose();
  }
  hornFlangeGeo.dispose();
  tapeRingGeo.dispose();
  boltGeo.dispose();

  // 3. Front Weight Medallion (+Z) & Rear Foundry Spec Plate (-Z)
  const medGeo = makeLatheProfile([
    [0, 0],
    [L.rMedallion * 1.04, 0],
    [L.rMedallion * 1.00, 0.012 * S],
    [L.rMedallion * 0.90, 0.018 * S],
    [0, 0.018 * S]
  ], 20);
  const medMesh = markNamedPart(makeMesh('kb_front_medallion_frame', medGeo, matSteel));
  medMesh.rotation.x = Math.PI * 0.5;
  medMesh.position.set(0, L.bellCenterY, L.rBell - 0.004 * S);
  animGroup.add(medMesh);
  medGeo.dispose();

  const matWeightDecal = makeCanvasDecal('mat_kb_weight_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 148px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(`${L.weightKg}`, w * 0.5, h * 0.44, w * 0.66);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.fillText('KG', w * 0.5, h * 0.72, w * 0.52);
  }, { width: 384, height: 384, clipCircle: true, roughness: 0.34, metalness: 0.18 });
  mountSurfaceDecal('kb_front_weight_decal', medMesh, matWeightDecal, [L.rMedallion * 1.56, L.rMedallion * 1.56], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBell * 0.86, L.rBell * 0.44, 0.024 * S, 0.006 * S, 2, 2.5));
  const rearPlate = markNamedPart(makeMesh('kb_rear_spec_plate', rearPlateGeo, matStand));
  rearPlate.position.set(0, L.bellCenterY, -(L.rBell - 0.002 * S));
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_kb_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.steel;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(`${L.weightLb} LB PRO`, w * 0.5, h * 0.38, w - 44);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('CAL +/- 10G', w * 0.5, h * 0.72, w - 44);
  }, { width: 256, height: 128, roughness: 0.40, metalness: 0.22 });
  mountSurfaceDecal('kb_rear_spec_decal', rearPlate, matRearDecal, [L.rBell * 0.72, L.rBell * 0.32], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const sgn of [-1, 1]) {
    const rev = makeMesh(`kb_rear_plate_rivet_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    rev.position.set(sgn * L.rBell * 0.36, L.bellCenterY, -(L.rBell + 0.009 * S));
    animGroup.add(rev);
  }
  rivetGeo.dispose();

  // 4. Optional Protective Shock-Absorbing Rubber Base Bumper (structure knob)
  if (hasRubberBase) {
    const bumperGeo = makeLatheProfile([
      [0, 0],
      [L.rBell * 0.80, 0],
      [L.rBell * 0.88, L.rubberLift * 0.55],
      [L.rBell * 0.94, L.rubberLift + L.bellH * 0.13],
      [L.rBell * 0.86, L.rubberLift + L.bellH * 0.18],
      [L.rBell * 0.62, L.rubberLift + L.bellH * 0.14],
      [0, L.rubberLift + L.bellH * 0.10]
    ], 22);
    const bumperMesh = markNamedPart(makeMesh('kb_rubber_bumper_ring', bumperGeo, matRubber));
    bumperMesh.position.set(0, L.standH, 0);
    animGroup.add(bumperMesh);
    bumperGeo.dispose();

    const lugGeo = makeRoundedBox(0.026 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const lug = makeMesh(`kb_rubber_tread_${i + 1}`, lugGeo, matRubber);
      lug.position.set(Math.cos(ang) * L.rBell * 0.86, L.standH + 0.014 * S, Math.sin(ang) * L.rBell * 0.86);
      lug.rotation.y = -ang + Math.PI * 0.5;
      animGroup.add(lug);
    }
    lugGeo.dispose();
  }

  // 5. Optional Heavy-Duty Steel Gym Display Cradle Stand (structure knob)
  const standNodes = [];
  if (hasGymStand) {
    const footH = 0.016 * S;
    const plinthH = L.standH - footH + 0.004 * S;
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW, plinthH, L.standD, 0.012 * S, 2, 2.55, 0.94));
    const plinthMesh = markNamedPart(makeMesh('kb_stand_plinth', plinthGeo, matStand));
    plinthMesh.position.set(0, footH - 0.004 * S + plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    standNodes.push(plinthMesh);
    plinthGeo.dispose();

    const cradleRimGeo = makeLatheProfile([
      [L.rBell * 0.78, 0],
      [L.rBell * 1.04, 0],
      [L.rBell * 1.02, 0.015 * S],
      [L.rBell * 0.86, 0.015 * S],
      [L.rBell * 0.78, 0]
    ], 22);
    const cradleRim = makeMesh('kb_stand_cradle_rim', cradleRimGeo, matRubber);
    cradleRim.position.set(0, L.standH - 0.002 * S, 0);
    animGroup.add(cradleRim);
    standNodes.push(cradleRim);
    cradleRimGeo.dispose();

    const railPts = [
      [-L.standD * 0.42, 0],
      [L.standD * 0.42, 0],
      [L.standD * 0.34, 0.036 * S],
      [-L.standD * 0.34, 0.036 * S]
    ];
    const railGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(railPts, 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }));
    for (const sgn of [-1, 1]) {
      const rail = makeMesh(`kb_stand_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matSteel);
      rail.position.set(sgn * (L.standW * 0.5 - 0.016 * S), L.standH - 0.006 * S, 0);
      animGroup.add(rail);
      standNodes.push(rail);
    }
    railGeo.dispose();

    const footGeo = makeRoundedBox(0.044 * S, footH, 0.044 * S, 0.006 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`kb_stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.standW * 0.5 - 0.036 * S), footH * 0.5, sz * (L.standD * 0.5 - 0.036 * S));
        animGroup.add(foot);
        standNodes.push(foot);
      }
    }
    footGeo.dispose();

    const standPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW * 0.52, 0.026 * S, 0.014 * S, 0.004 * S, 1, 2.6));
    const standPlaque = makeMesh('kb_stand_front_plaque', standPlaqueGeo, matBrass);
    standPlaque.position.set(0, footH + plinthH * 0.5, L.standD * 0.5 + 0.002 * S);
    animGroup.add(standPlaque);
    standPlaqueGeo.dispose();

    const standLedGeo = makeRoundedBox(L.standW * 0.36, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.5);
    const standLed = makeMesh('kb_stand_led_strip', standLedGeo, matLed, false);
    standLed.position.set(0, footH + plinthH * 0.22, L.standD * 0.5 + 0.005 * S);
    animGroup.add(standLed);
    standLedGeo.dispose();
  }

  // 6. Sockets & Analytical Colliders
  addSocket('grip_handle', animGroup, [0, L.handleTopY + 0.004 * S, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['tool', 'vfx_status']
  });
  addSocket('base_dock', animGroup, [0, 0, 0], [0, 0, 0], {
    provides: 'prop_small'
  });

  addAutoCollider([bellMesh, handleMesh], {
    name: 'col_kb_body',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hasGymStand && standNodes.length > 0) {
    addAutoCollider(standNodes, {
      name: 'col_kb_stand',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}