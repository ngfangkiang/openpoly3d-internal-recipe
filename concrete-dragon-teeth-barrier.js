// Asset: concrete_dragon_teeth_barrier | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m anti-tank concrete dragon's teeth fortification with staggered pyramids, steel tie-beam, concertina wire, and hazard beacon.
// Zeroed static_diorama rig, locked 2.000m X-mating faces, shared aoYRange concrete continuity, and day/night decoupled strobe emissive.

export const meta = {
  id: 'concrete_dragon_teeth_barrier',
  name: 'Concrete Dragon Teeth Barrier',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'anti_tank_barrier', 'tactical_cover', 'customizable_colorway'],
  sceneTags: ['barrier', 'concrete', 'dragon_teeth', 'defense', 'military', 'modular', 'fortification', 'boundary'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular snap port for seamless barrier line tiling',
    snap_right: 'Right 2.0m modular snap port for seamless barrier line tiling',
    top_stack: 'Center plinth anchor for field sensors, sandbags, or portable beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_concrete',
      options: ['weathered_concrete', 'desert_sandcrete', 'arctic_bunker']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    toothHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.88,
      max: 1.36,
      step: 0.08
    },
    rowDepth: {
      type: 'number',
      group: 'proportion',
      default: 1.18,
      min: 0.96,
      max: 1.38,
      step: 0.06
    },
    hasConcertinaWire: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWarningBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Anti-Tank Line',
      values: {
        colorway: 'weathered_concrete',
        accentColor: '',
        toothHeight: 1.12,
        rowDepth: 1.18,
        hasConcertinaWire: true,
        hasWarningBeacon: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Low Bare Concrete Block',
      values: {
        colorway: 'weathered_concrete',
        accentColor: '',
        toothHeight: 0.88,
        rowDepth: 0.96,
        hasConcertinaWire: false,
        hasWarningBeacon: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Heavy Fortified Perimeter',
      values: {
        colorway: 'desert_sandcrete',
        accentColor: '',
        toothHeight: 1.36,
        rowDepth: 1.38,
        hasConcertinaWire: true,
        hasWarningBeacon: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Checkpoint Alert',
      values: {
        colorway: 'arctic_bunker',
        accentColor: '#FF9E2C',
        toothHeight: 1.20,
        rowDepth: 1.24,
        hasConcertinaWire: true,
        hasWarningBeacon: true,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Desert Beacon Barricade',
      values: {
        colorway: 'desert_sandcrete',
        accentColor: '#00E5FF',
        toothHeight: 1.28,
        rowDepth: 1.08,
        hasConcertinaWire: false,
        hasWarningBeacon: true,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'modular_barbed_wire_fence',
    'concrete_jersey_barrier',
    'military_guard_booth',
    'steel_czech_hedgehog'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeStrutBetween,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_concrete', 'desert_sandcrete', 'arctic_bunker'], 'weathered_concrete');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const toothHeight = clamp(options.toothHeight, 0.88, 1.36, 1.12);
  const rowDepth = clamp(options.rowDepth, 0.96, 1.38, 1.18);
  const hasConcertinaWire = options.hasConcertinaWire !== undefined ? Boolean(options.hasConcertinaWire) : true;
  const hasWarningBeacon = options.hasWarningBeacon !== undefined ? Boolean(options.hasWarningBeacon) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, toothHeight, rowDepth, hasConcertinaWire, hasWarningBeacon, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'modular_2m_kit',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    weathered_concrete: { concrete: '#8A9199', trim: '#646B73', iron: '#3A414A', steel: '#AEB8C4', hazard: '#E6A82E', beacon: '#FF9E2C' },
    desert_sandcrete:   { concrete: '#C4B193', trim: '#968469', iron: '#4A433B', steel: '#B5ACA0', hazard: '#D98A2B', beacon: '#FF9E2C' },
    arctic_bunker:      { concrete: '#C2CCD6', trim: '#8996A6', iron: '#323A45', steel: '#B8C6D4', hazard: '#D64545', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_concrete;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const wallW = 2.0;
  const baseH = 0.16;
  const apronH = 0.06;
  const deckY = baseH + apronH;
  const frontToothH = toothHeight - deckY;
  const rearToothH = frontToothH * 1.08;
  const totalH = deckY + rearToothH + 0.18;
  const toothBaseW = 0.46;
  const toothBaseD = Math.min(0.44, rowDepth * 0.36);
  const rowOffsetZ = rowDepth * 0.21;

  const L = strictLayout({
    wallW,
    baseH,
    apronH,
    deckY,
    rowDepth,
    frontToothH,
    rearToothH,
    totalH,
    toothBaseW,
    toothBaseD,
    rowOffsetZ,
    hasConcertinaWire,
    hasWarningBeacon
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const matConcrete = makeMat('mat_dt_concrete', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.90,
    metalness: 0.02,
    aoYRange: [0, L.totalH],
    weathering: 'subtle'
  });
  const matConcreteTrim = makeMat('mat_dt_concrete_trim', 'stone_mineral', {
    color: pal.trim,
    roughness: 0.85,
    metalness: 0.03,
    aoYRange: [0, L.totalH],
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_dt_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matSteel = makeMat('mat_dt_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matHazard = makeMat('mat_dt_hazard', 'secondary_trim', {
    color: pal.hazard,
    roughness: 0.44,
    metalness: 0.06
  });
  const matBeacon = makeMat('mat_dt_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_concrete;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_dt_concrete) matByName.mat_dt_concrete.color.set(p.concrete);
    if (matByName.mat_dt_concrete_trim) matByName.mat_dt_concrete_trim.color.set(p.trim);
    if (matByName.mat_dt_iron) matByName.mat_dt_iron.color.set(p.iron);
    if (matByName.mat_dt_steel) matByName.mat_dt_steel.color.set(p.steel);
    if (matByName.mat_dt_hazard) matByName.mat_dt_hazard.color.set(p.hazard);
    if (matByName.mat_dt_beacon) {
      matByName.mat_dt_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_dt_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_dt_beacon, bHex, 1.65);
    }
  });

  // 1. Foundation Slab & Stepped Apron (strict 2.000m flat X mating faces)
  const slabGeo = makeRoundedBox(L.wallW, L.baseH, L.rowDepth, 0.014, {
    segments: 2, smoothness: smoothVal, flatAxes: ['x']
  });
  const slabMesh = markNamedPart(makeMesh('foundation_slab', slabGeo, matConcreteTrim));
  slabMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(slabMesh);
  slabGeo.dispose();

  const apronGeo = makeRoundedBox(L.wallW, L.apronH, L.rowDepth - 0.14, 0.012, {
    segments: 2, smoothness: smoothVal, flatAxes: ['x']
  });
  const apronMesh = markNamedPart(makeMesh('foundation_apron', apronGeo, matConcrete));
  apronMesh.position.set(0, L.baseH + L.apronH * 0.5, 0);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  // Interlock steel joiner plates & anchor bolts (inset <= 0.996m from X edges)
  const joinerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.095, 0.024, 0.008, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.016, 6);
  for (const sx of [-1, 1]) {
    const xTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const plate = makeMesh(`interlock_plate_${xTag}_${zTag}`, joinerGeo, matIron);
      plate.position.set(sx * 0.90, L.baseH * 0.52, sz * (L.rowDepth * 0.5 + 0.006));
      animGroup.add(plate);

      const bolt = makeMesh(`interlock_bolt_${xTag}_${zTag}`, boltGeo, matSteel);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sx * 0.90, L.baseH * 0.52, sz * (L.rowDepth * 0.5 + 0.020));
      animGroup.add(bolt);
    }
  }
  joinerGeo.dispose();
  boltGeo.dispose();

  // Rear heavy steel tie-beam, clamps, and reinforcement gussets (back_34 detail)
  const tieBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.96, 0.065, 0.055, 0.008, 1, 2.8));
  const tieBeam = markNamedPart(makeMesh('rear_tie_beam', tieBeamGeo, matIron));
  tieBeam.position.set(0, L.baseH + 0.038, -L.rowDepth * 0.5 + 0.048);
  animGroup.add(tieBeam);
  tieBeamGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.088, 0.076, 0.008, 1, 2.8));
  for (const [ci, cx] of [[1, -0.72], [2, 0.0], [3, 0.72]]) {
    const clampMesh = makeMesh(`rear_tie_clamp_${ci}`, clampGeo, matSteel);
    clampMesh.position.set(cx, L.baseH + 0.040, -L.rowDepth * 0.5 + 0.048);
    animGroup.add(clampMesh);
  }
  clampGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.08, 0], [0.08, 0], [0.04, 0.14], [-0.04, 0.14]],
    0.042, 0.006, { axis: 'x', cornerRadius: 0.008, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const gTag = sx > 0 ? 'l' : 'r';
    const gusset = makeMesh(`rear_gusset_${gTag}`, gussetGeo, matIron);
    gusset.position.set(sx * 0.72, L.deckY - 0.012, -L.rowOffsetZ - 0.04);
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  // 2. Staggered Concrete Dragon's Teeth Pyramids (3 Front + 2 Taller Rear)
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.toothBaseW + 0.05, 0.078, L.toothBaseD + 0.05, 0.016,
    { segments: 2, smoothness: smoothVal, taper: 0.90, taperAnchor: 'bottom' }
  ));
  const frontToothGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.toothBaseW, L.frontToothH, L.toothBaseD, 0.034,
    { segments: 2, smoothness: 2.35, taper: 0.26, taperAnchor: 'bottom' }
  ));
  const rearToothGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.toothBaseW * 1.04, L.rearToothH, L.toothBaseD * 1.04, 0.036,
    { segments: 2, smoothness: 2.35, taper: 0.25, taperAnchor: 'bottom' }
  ));
  const pourBandGeo = makeRoundedBox(
    L.toothBaseW * 0.70, 0.032, L.toothBaseD * 0.70, 0.008,
    { segments: 1, smoothness: 2.6, taper: 0.94, taperAnchor: 'bottom' }
  );
  const rEye = 0.036;
  const liftEyeGeo = new THREE.TorusGeometry(rEye, 0.011, 8, 14);

  const frontXs = [-0.64, 0.0, 0.64];
  let centerFrontTooth = null;
  for (let i = 0; i < frontXs.length; i++) {
    const tx = frontXs[i];
    const tz = L.rowOffsetZ;
    const yawJitter = i === 1 ? 0 : (rand() - 0.5) * 0.07;

    const collar = makeMesh(`tooth_front_collar_${i + 1}`, collarGeo, matConcreteTrim);
    collar.position.set(tx, L.deckY + 0.028, tz);
    collar.rotation.y = yawJitter;
    animGroup.add(collar);

    const body = markNamedPart(makeMesh(`tooth_front_${i + 1}`, frontToothGeo, matConcrete));
    body.position.set(tx, L.deckY + L.frontToothH * 0.5 - 0.015, tz);
    body.rotation.y = yawJitter;
    animGroup.add(body);
    if (i === 1) centerFrontTooth = body;

    const eye = makeMesh(`tooth_front_eye_${i + 1}`, liftEyeGeo, matIron);
    eye.position.set(tx, L.deckY + L.frontToothH - 0.012, tz);
    eye.rotation.y = yawJitter + Math.PI * 0.25;
    animGroup.add(eye);
  }

  const rearXs = [-0.36, 0.36];
  for (let i = 0; i < rearXs.length; i++) {
    const tx = rearXs[i];
    const tz = -L.rowOffsetZ;
    const yawJitter = (rand() - 0.5) * 0.06;

    const collar = makeMesh(`tooth_rear_collar_${i + 1}`, collarGeo, matConcreteTrim);
    collar.position.set(tx, L.deckY + 0.028, tz);
    collar.rotation.y = yawJitter;
    animGroup.add(collar);

    const body = markNamedPart(makeMesh(`tooth_rear_${i + 1}`, rearToothGeo, matConcrete));
    body.position.set(tx, L.deckY + L.rearToothH * 0.5 - 0.015, tz);
    body.rotation.y = yawJitter;
    animGroup.add(body);

    const pourBand = makeMesh(`tooth_rear_band_${i + 1}`, pourBandGeo, matConcreteTrim);
    pourBand.position.set(tx, L.deckY + L.rearToothH * 0.44, tz);
    pourBand.rotation.y = yawJitter;
    animGroup.add(pourBand);

    const eye = makeMesh(`tooth_rear_eye_${i + 1}`, liftEyeGeo, matIron);
    eye.position.set(tx, L.deckY + L.rearToothH - 0.012, tz);
    eye.rotation.y = yawJitter - Math.PI * 0.25;
    animGroup.add(eye);
  }

  collarGeo.dispose();
  frontToothGeo.dispose();
  rearToothGeo.dispose();
  pourBandGeo.dispose();
  liftEyeGeo.dispose();

  // 3. Structure Knob 1: Concertina Barbed Wire & Steel Pickets
  if (L.hasConcertinaWire) {
    const picketH = L.frontToothH * 0.72;
    const picketY = L.deckY + picketH * 0.5 - 0.015;
    const picketZ = 0.01;
    const picketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, picketH, 0.036, 0.006, 1, 2.8));
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.024, 0.088, 0.006, 1, 2.8));
    const picketXs = [-0.82, 0.0, 0.82];

    for (let i = 0; i < picketXs.length; i++) {
      const px = picketXs[i];
      const flange = makeMesh(`wire_flange_${i + 1}`, flangeGeo, matIron);
      flange.position.set(px, L.deckY + 0.008, picketZ);
      animGroup.add(flange);

      const picket = markNamedPart(makeMesh(`wire_picket_${i + 1}`, picketGeo, matIron));
      picket.position.set(px, picketY, picketZ);
      animGroup.add(picket);
    }
    picketGeo.dispose();
    flangeGeo.dispose();

    const wireTopY = L.deckY + picketH - 0.06;
    const wireMidY = L.deckY + picketH * 0.58;
    const topStrut = makeStrutBetween(
      'wire_tension_top',
      [-0.84, wireTopY, picketZ],
      [0.84, wireTopY, picketZ],
      0.008,
      matSteel,
      { embed: 0.01, radialSeg: 6 }
    );
    const midStrut = makeStrutBetween(
      'wire_tension_mid',
      [-0.84, wireMidY, picketZ],
      [0.84, wireMidY, picketZ],
      0.007,
      matSteel,
      { embed: 0.01, radialSeg: 6 }
    );
    animGroup.add(topStrut, midStrut);

    const rCoil = 0.135;
    const coilCenterY = L.deckY + picketH * 0.74;
    for (let c = 0; c < 2; c++) {
      const pts = [];
      const steps = 38;
      const turns = 4.5;
      const phase = c * Math.PI;
      for (let s = 0; s <= steps; s++) {
        const u = s / steps;
        const x = -0.92 + u * 1.84;
        const ang = u * Math.PI * 2 * turns + phase;
        const y = coilCenterY + Math.sin(ang) * rCoil;
        const z = picketZ + Math.cos(ang) * rCoil * 0.82;
        pts.push([x, y, z]);
      }
      const coilGeo = makeTaperedTube(pts, 0.0075, 42, 6, { profile: 'round' });
      const coilMesh = markNamedPart(makeMesh(`concertina_coil_${c + 1}`, coilGeo, matSteel));
      animGroup.add(coilMesh);
      coilGeo.dispose();
    }
  }

  // 4. Structure Knob 2: Front Hazard Stencil Plate & Solar Strobe Beacon
  if (L.hasWarningBeacon) {
    const plateW = 0.54;
    const plateH = 0.13;
    const plateD = 0.026;
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, plateD, 0.008, 1, 2.8));
    const hazardPlate = markNamedPart(makeMesh('hazard_sign_plate', plateGeo, matHazard));
    hazardPlate.position.set(0, L.baseH * 0.56, L.rowDepth * 0.5 + plateD * 0.5 - 0.004);
    animGroup.add(hazardPlate);
    plateGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.009, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const r = makeMesh(`hazard_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matIron);
        r.position.set(sx * (plateW * 0.5 - 0.024), L.baseH * 0.56 + sy * (plateH * 0.5 - 0.020), L.rowDepth * 0.5 + plateD - 0.002);
        animGroup.add(r);
      }
    }
    rivetGeo.dispose();

    const matHazardDecal = makeCanvasDecal('mat_dt_hazard_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E6A82E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#242930';
      const stripeW = 28;
      for (let x = -h; x < w + h; x += stripeW * 2) {
        ctx2d.beginPath();
        ctx2d.moveTo(x, h);
        ctx2d.lineTo(x + stripeW, h);
        ctx2d.lineTo(x + stripeW + h * 0.7, 0);
        ctx2d.lineTo(x + h * 0.7, 0);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#242930';
      ctx2d.fillRect(46, 22, w - 92, h - 44);
      ctx2d.strokeStyle = '#E6A82E';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(48, 24, w - 96, h - 48);
      ctx2d.fillStyle = '#F7F9FC';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BARRIER', w * 0.5, h * 0.5, w - 114);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.08 });

    mountSurfaceDecal('hazard_front_decal', hazardPlate, matHazardDecal, [plateW * 0.88, plateH * 0.78], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });

    // Top-mounted warning strobe beacon on center front tooth crown
    const beaconBaseY = L.deckY + L.frontToothH - 0.012;
    const beaconZ = L.rowOffsetZ;
    const beaconMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.042, 0.11, 0.010, 1, 2.8));
    const beaconMount = markNamedPart(makeMesh('beacon_housing', beaconMountGeo, matIron));
    beaconMount.position.set(0, beaconBaseY + 0.022, beaconZ);
    animGroup.add(beaconMount);
    beaconMountGeo.dispose();

    const beaconLensGeo = makeFaceted(new THREE.CylinderGeometry(0.036, 0.042, 0.072, 10));
    const beaconLens = markNamedPart(makeMesh('beacon_lens', beaconLensGeo, matBeacon, false));
    beaconLens.position.set(0, beaconBaseY + 0.072, beaconZ);
    animGroup.add(beaconLens);
    beaconLensGeo.dispose();

    const beaconCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092, 0.020, 0.092, 0.006, 1, 2.8));
    const beaconCap = makeMesh('beacon_cap', beaconCapGeo, matIron);
    beaconCap.position.set(0, beaconBaseY + 0.114, beaconZ);
    animGroup.add(beaconCap);
    beaconCapGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(0.048, 0.007, 6, 12);
    const cageRing = makeMesh('beacon_cage_ring', cageRingGeo, matSteel);
    cageRing.rotation.x = Math.PI * 0.5;
    cageRing.position.set(0, beaconBaseY + 0.074, beaconZ);
    animGroup.add(cageRing);
    cageRingGeo.dispose();
  }

  // Standard 2.0m modular snap sockets + top stack socket + analytical collider
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall', 'prop_small']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.deckY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  if (centerFrontTooth) {
    addAutoCollider(animGroup, {
      name: 'col_barrier_main',
      type: 'box',
      parentNode: animGroup,
      layer: 'architecture'
    });
  }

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