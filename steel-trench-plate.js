// Asset: steel_trench_plate | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Heavy-duty beveled steel road trench cover plate with anti-slip tread bars, recessed lifting eye, corner anchor pins, optional cold-patch approach ramps, and diagonal safety beacons.
export const meta = {
  id: 'steel_trench_plate',
  name: 'Steel Trench Plate',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'drive_over_cover', 'industrial_hazard', 'customizable_colorway'],
  sceneTags: ['construction', 'roadwork', 'trench', 'steel', 'plate', 'hazard', 'industrial', 'street'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center deck for stacking traffic cones, signage, or roadwork crates',
    slot_1: 'Front-left corner deck mount for auxiliary cones or small tools',
    slot_2: 'Rear-right corner deck mount for auxiliary cones or small tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'municipal_steel',
      options: ['municipal_steel', 'hazard_yellow', 'weathered_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plateWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.40,
      min: 1.60,
      max: 3.00,
      step: 0.10
    },
    hasSafetyRamps: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWarningBeacons: {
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
      min: 0.70,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Municipal Road Plate',
      values: {
        colorway: 'municipal_steel',
        accentColor: '',
        plateWidth: 2.40,
        hasSafetyRamps: true,
        hasWarningBeacons: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Bare Iron Plate',
      values: {
        colorway: 'weathered_iron',
        accentColor: '',
        plateWidth: 1.60,
        hasSafetyRamps: false,
        hasWarningBeacons: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Heavy Highway Span Plate',
      values: {
        colorway: 'hazard_yellow',
        accentColor: '',
        plateWidth: 3.00,
        hasSafetyRamps: true,
        hasWarningBeacons: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Roadwork Beacon Plate',
      values: {
        colorway: 'municipal_steel',
        accentColor: '#FF9E2C',
        plateWidth: 2.50,
        hasSafetyRamps: true,
        hasWarningBeacons: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Hazard Utility Deck',
      values: {
        colorway: 'hazard_yellow',
        accentColor: '#00E5FF',
        plateWidth: 2.10,
        hasSafetyRamps: false,
        hasWarningBeacons: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'traffic_safety_cone',
    'steel_trench_barricade',
    'asphalt_cold_patch_bag',
    'portable_work_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['municipal_steel', 'hazard_yellow', 'weathered_iron'], 'municipal_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plateWidth = clamp(options.plateWidth, 1.60, 3.00, 2.40);
  const hasSafetyRamps = options.hasSafetyRamps !== undefined ? Boolean(options.hasSafetyRamps) : true;
  const hasWarningBeacons = options.hasWarningBeacons !== undefined ? Boolean(options.hasWarningBeacons) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.40, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    plateWidth,
    hasSafetyRamps,
    hasWarningBeacons,
    nightMode,
    scale: scaleVal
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
    municipal_steel: {
      steel: '#5A636E',
      trim: '#E5A823',
      hardware: '#383F48',
      ramp: '#2E333B',
      beacon: '#FF9E2C'
    },
    hazard_yellow: {
      steel: '#68707A',
      trim: '#F2B824',
      hardware: '#323840',
      ramp: '#2B3037',
      beacon: '#FF7A1A'
    },
    weathered_iron: {
      steel: '#4E535A',
      trim: '#C97B32',
      hardware: '#2E333A',
      ramp: '#2A2D33',
      beacon: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.municipal_steel;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const plateW = plateWidth * S;
  const plateD = 1.42 * S;
  const padH = 0.020 * S;
  const plateBotY = 0.012 * S;
  const plateH = 0.058 * S;
  const plateTopY = plateBotY + plateH;
  const rampD = 0.24 * S;
  const wellW = 0.34 * S;
  const wellD = 0.28 * S;
  const wellH = 0.044 * S;
  const anchorOffX = plateW * 0.5 - 0.14 * S;
  const anchorOffZ = plateD * 0.5 - 0.14 * S;
  const decalW = Math.min(0.62 * S, plateW * 0.28);
  const decalH = 0.30 * S;
  const decalOffX = Math.max(wellW * 0.5 + decalW * 0.5 + 0.08 * S, plateW * 0.26);
  const treadRowZ = plateD * 0.5 - 0.24 * S;
  const beaconOffX = plateW * 0.5 - 0.20 * S;
  const beaconOffZ = plateD * 0.5 - 0.20 * S;
  const rBolt = 0.024 * S;
  const rWasher = 0.042 * S;
  const rPin = 0.014 * S;
  const rRing = 0.062 * S;
  const rBeacon = 0.068 * S;

  const L = strictLayout({
    S,
    plateW,
    plateD,
    padH,
    plateBotY,
    plateH,
    plateTopY,
    rampD,
    wellW,
    wellD,
    wellH,
    anchorOffX,
    anchorOffZ,
    decalW,
    decalH,
    decalOffX,
    treadRowZ,
    beaconOffX,
    beaconOffZ,
    rBolt,
    rWasher,
    rPin,
    rRing,
    rBeacon
  });

  const matSteel = makeMat('mat_trench_steel', 'primary_surface', {
    color: pal.steel,
    roughness: 0.44,
    metalness: 0.54,
    hdrMetalness: 0.84,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_trench_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.48,
    metalness: 0.12,
    weathering: 'subtle'
  });
  const matHardware = makeMat('mat_trench_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRamp = makeMat('mat_trench_ramp', 'stone_mineral', {
    color: pal.ramp,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    weathering: 'subtle'
  });
  const matBeaconLens = makeMat('mat_trench_beacon_lens', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.municipal_steel;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_trench_steel) matByName.mat_trench_steel.color.set(p.steel);
    if (matByName.mat_trench_trim) matByName.mat_trench_trim.color.set(p.trim);
    if (matByName.mat_trench_hardware) matByName.mat_trench_hardware.color.set(p.hardware);
    if (matByName.mat_trench_ramp) matByName.mat_trench_ramp.color.set(p.ramp);
    if (matByName.mat_trench_beacon_lens) {
      matByName.mat_trench_beacon_lens.color.set(bHex);
      setDayEmissive(matByName.mat_trench_beacon_lens, bHex, 0.22);
      setNightEmissive(matByName.mat_trench_beacon_lens, bHex, 1.45);
    }
  });

  // 1. Underside rubber anti-rattle bedding pad (grounds at y = 0)
  const beddingGeo = makeRoundedBox(L.plateW - 0.08 * S, L.padH, L.plateD - 0.08 * S, 0.008 * S, 1, 2.6);
  const beddingMesh = markNamedPart(makeMesh('trench_rubber_bedding', beddingGeo, matRamp));
  beddingMesh.position.set(0, L.padH * 0.5, 0);
  animGroup.add(beddingMesh);
  beddingGeo.dispose();

  // 2. Primary heavy steel trench cover plate
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.014 * S, 2, 2.55));
  const plateMesh = markNamedPart(makeMesh('trench_plate_main', plateGeo, matSteel));
  plateMesh.position.set(0, L.plateBotY + L.plateH * 0.5, 0);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  // 3. Side steel edge bumper rails along -X and +X flanks
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.plateH * 0.72, L.plateD - 0.16 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const bumper = markNamedPart(makeMesh(`side_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matTrim));
    bumper.position.set(sx * (L.plateW * 0.5 + 0.006 * S), L.plateBotY + L.plateH * 0.5, 0);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  // 4. Central recessed lifting-eye pocket & forged crane bail
  const wellGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.wellW, L.wellH, L.wellD, 0.044 * S, L.wellH * 0.64, 0.008 * S, { upAxis: '+y' })
  );
  const wellMesh = markNamedPart(makeMesh('lifting_eye_well', wellGeo, matHardware));
  wellMesh.position.set(0, L.plateTopY - L.wellH * 0.5 + 0.010 * S, 0);
  animGroup.add(wellMesh);
  wellGeo.dispose();

  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.032 * S, 0.056 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const clevis = makeMesh(`lifting_clevis_${sx > 0 ? 'l' : 'r'}`, clevisGeo, matHardware);
    clevis.position.set(sx * 0.054 * S, L.plateTopY - 0.002 * S, 0);
    animGroup.add(clevis);
  }
  clevisGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.15 * S, 8);
  const pinMesh = makeMesh('lifting_pin', pinGeo, matSteel);
  pinMesh.rotation.z = Math.PI * 0.5;
  pinMesh.position.set(0, L.plateTopY + 0.002 * S, 0);
  animGroup.add(pinMesh);
  pinGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.014 * S, 8, 16);
  const ringMesh = markNamedPart(makeMesh('lifting_ring', ringGeo, matTrim));
  ringMesh.rotation.x = Math.PI * 0.5 - 0.24;
  ringMesh.position.set(0, L.plateTopY + 0.012 * S, 0.024 * S);
  animGroup.add(ringMesh);
  ringGeo.dispose();

  // 5. Four corner road-anchor tie-down bosses, washers & hex spikes
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.024 * S, 0.12 * S, 0.008 * S, 1, 2.8));
  const washerGeo = new THREE.CylinderGeometry(L.rWasher, L.rWasher * 1.08, 0.010 * S, 10);
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.026 * S, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bx = sx * L.anchorOffX;
      const bz = sz * L.anchorOffZ;

      const boss = makeMesh(`anchor_boss_${tag}`, bossGeo, matHardware);
      boss.position.set(bx, L.plateTopY + 0.004 * S, bz);
      animGroup.add(boss);

      const washer = makeMesh(`anchor_washer_${tag}`, washerGeo, matTrim);
      washer.position.set(bx, L.plateTopY + 0.017 * S, bz);
      animGroup.add(washer);

      const bolt = makeMesh(`anchor_bolt_${tag}`, boltGeo, matHardware);
      bolt.position.set(bx, L.plateTopY + 0.028 * S, bz);
      animGroup.add(bolt);
    }
  }
  bossGeo.dispose();
  washerGeo.dispose();
  boltGeo.dispose();

  // 6. Raised anti-slip traction tread bars along front and rear wheel-track zones
  const treadW = Math.max(0.24 * S, (L.plateW - 0.72 * S) * 0.22);
  const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(treadW, 0.014 * S, 0.052 * S, 0.004 * S, 1, 2.4));
  const treadSpan = L.plateW * 0.5 - 0.36 * S;
  const treadXs = [-treadSpan * 0.85, -treadSpan * 0.28, treadSpan * 0.28, treadSpan * 0.85];
  let treadIdx = 0;
  for (const sz of [-1, 1]) {
    for (const tx of treadXs) {
      treadIdx += 1;
      const bar = makeMesh(`tread_bar_${treadIdx}`, treadGeo, matHardware);
      bar.position.set(tx, L.plateTopY + 0.003 * S, sz * L.treadRowZ);
      animGroup.add(bar);
    }
  }
  treadGeo.dispose();

  // 7. Top deck industrial hazard & utility stencil decals (unobstructed outer +Y face)
  const matHazardDecal = makeCanvasDecal('mat_trench_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B31';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A823';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 24, 0);
      ctx2d.lineTo(x + 24 - 36, 42);
      ctx2d.lineTo(x - 36, 42);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 42);
      ctx2d.lineTo(x + 24, h - 42);
      ctx2d.lineTo(x + 24 - 36, h);
      ctx2d.lineTo(x - 36, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E5A823';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TRENCH COVER', w * 0.5, h * 0.43, w - 56);
    ctx2d.fillStyle = '#E5A823';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('MAX LOAD 20T', w * 0.5, h * 0.67, w - 56);
  }, { width: 512, height: 256, roughness: 0.52, metalness: 0.10 });

  mountSurfaceDecal('decal_hazard_l', plateMesh, matHazardDecal, [L.decalW, L.decalH], {
    face: '+y',
    offsetUV: [-L.decalOffX, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matUtilityDecal = makeCanvasDecal('mat_trench_utility_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B31';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5A823';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#E5A823';
    ctx2d.beginPath();
    ctx2d.moveTo(96, 62);
    ctx2d.lineTo(148, 186);
    ctx2d.lineTo(44, 186);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#262B31';
    ctx2d.font = 'bold 72px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('!', 96, 146, 56);
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 52px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('DPW-04', 176, 102, w - 210);
    ctx2d.fillStyle = '#E5A823';
    ctx2d.font = 'bold 36px sans-serif';
    ctx2d.fillText('SLOW · STEEL PLATE', 176, 166, w - 210);
  }, { width: 512, height: 256, roughness: 0.52, metalness: 0.10 });

  mountSurfaceDecal('decal_utility_r', plateMesh, matUtilityDecal, [L.decalW, L.decalH], {
    face: '+y',
    offsetUV: [L.decalOffX, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Optional front & rear cold-patch beveled approach ramps + cat's-eye road studs
  if (hasSafetyRamps) {
    const rampProfile = [
      [-0.018 * S, 0],
      [L.rampD, 0],
      [L.rampD, 0.014 * S],
      [0.010 * S, L.plateTopY - 0.004 * S],
      [-0.018 * S, L.plateTopY - 0.004 * S]
    ];
    const rampGeo = makeBeveledExtrude(rampProfile, L.plateW - 0.04 * S, 0.008 * S, {
      axis: 'x',
      cornerRadius: 0.006 * S,
      bevelSegments: 1
    });

    const rampFront = markNamedPart(makeMesh('ramp_front', rampGeo, matRamp));
    rampFront.position.set(0, 0, L.plateD * 0.5);
    animGroup.add(rampFront);

    const rampRear = markNamedPart(makeMesh('ramp_rear', rampGeo, matRamp));
    rampRear.rotation.y = Math.PI;
    rampRear.position.set(0, 0, -L.plateD * 0.5);
    animGroup.add(rampRear);
    rampGeo.dispose();

    const studBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.022 * S, 0.072 * S, 0.006 * S, 1, 2.6));
    const studLensGeo = makeRoundedBox(0.068 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.4);
    const studXs = [-L.plateW * 0.32, 0, L.plateW * 0.32];
    let studIdx = 0;
    for (const sz of [-1, 1]) {
      for (const sx of studXs) {
        studIdx += 1;
        const studBase = makeMesh(`road_stud_base_${studIdx}`, studBaseGeo, matHardware);
        studBase.position.set(sx, L.plateTopY - 0.012 * S, sz * (L.plateD * 0.5 + 0.065 * S));
        studBase.rotation.x = sz * 0.24;
        animGroup.add(studBase);

        const studLens = makeMesh(`road_stud_lens_${studIdx}`, studLensGeo, matBeaconLens, false);
        studLens.position.set(sx, L.plateTopY - 0.009 * S, sz * (L.plateD * 0.5 + 0.098 * S));
        studLens.rotation.x = sz * 0.24;
        animGroup.add(studLens);
      }
    }
    studBaseGeo.dispose();
    studLensGeo.dispose();
  }

  // 9. Optional diagonal corner warning flasher beacon pods with protective steel guard hoops
  if (hasWarningBeacons) {
    const podBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.032 * S, 0.19 * S, 0.010 * S, 1, 2.6));
    const podBodyGeo = new THREE.CylinderGeometry(L.rBeacon, L.rBeacon * 1.12, 0.068 * S, 10);
    const podLensGeo = new THREE.CylinderGeometry(L.rBeacon * 0.84, L.rBeacon * 0.90, 0.062 * S, 12);
    const podCapGeo = new THREE.CylinderGeometry(L.rBeacon * 0.88, L.rBeacon * 0.94, 0.022 * S, 10);
    const guardArchPts = [
      [-0.088 * S, 0, 0],
      [-0.082 * S, 0.145 * S, 0],
      [0, 0.175 * S, 0],
      [0.082 * S, 0.145 * S, 0],
      [0.088 * S, 0, 0]
    ];
    const guardGeo = makeTaperedTube(guardArchPts, 0.011 * S, 12, 8);

    const beaconCorners = [
      ['lf', L.beaconOffX, L.beaconOffZ],
      ['rb', -L.beaconOffX, -L.beaconOffZ]
    ];
    for (const [tag, bx, bz] of beaconCorners) {
      const podBase = markNamedPart(makeMesh(`beacon_base_${tag}`, podBaseGeo, matTrim));
      podBase.position.set(bx, L.plateTopY + 0.008 * S, bz);
      animGroup.add(podBase);

      const podBody = makeMesh(`beacon_body_${tag}`, podBodyGeo, matHardware);
      podBody.position.set(bx, L.plateTopY + 0.052 * S, bz);
      animGroup.add(podBody);

      const podLens = markNamedPart(makeMesh(`beacon_lens_${tag}`, podLensGeo, matBeaconLens, false));
      podLens.position.set(bx, L.plateTopY + 0.106 * S, bz);
      animGroup.add(podLens);

      const podCap = makeMesh(`beacon_cap_${tag}`, podCapGeo, matHardware);
      podCap.position.set(bx, L.plateTopY + 0.144 * S, bz);
      animGroup.add(podCap);

      const guardA = makeMesh(`beacon_guard_a_${tag}`, guardGeo, matTrim);
      guardA.position.set(bx, L.plateTopY + 0.012 * S, bz);
      guardA.rotation.y = Math.PI * 0.25;
      animGroup.add(guardA);

      const guardB = makeMesh(`beacon_guard_b_${tag}`, guardGeo, matTrim);
      guardB.position.set(bx, L.plateTopY + 0.012 * S, bz);
      guardB.rotation.y = -Math.PI * 0.25;
      animGroup.add(guardB);
    }

    podBaseGeo.dispose();
    podBodyGeo.dispose();
    podLensGeo.dispose();
    podCapGeo.dispose();
    guardGeo.dispose();
  }

  // 10. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.plateTopY + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.plateW * 0.34, L.plateTopY + 0.010 * S, L.plateD * 0.28], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addSocket('slot_2', animGroup, [L.plateW * 0.34, L.plateTopY + 0.010 * S, -L.plateD * 0.28], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_trench_plate',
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