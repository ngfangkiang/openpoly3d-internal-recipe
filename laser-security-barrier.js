// Asset: laser_security_barrier | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Twin armored emitter pylons, multi-tier laser beams, overhead sensor gantry, and hinged override terminal.

export const meta = {
  id: 'laser_security_barrier',
  name: 'Laser Security Barrier',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hazard_trigger', 'interactive_terminal', 'customizable_colorway'],
  sceneTags: ['scifi', 'laser', 'barrier', 'security', 'trap', 'trigger', 'checkpoint'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Right-side biometric terminal slot for keycards or hacking modules',
    interior_socket: 'Center floor threshold zone for tripwire sensors or status VFX',
    top_stack: 'Top mount on the left emitter pylon for auxiliary camera or beacon modules'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_crimson',
      options: ['hazard_crimson', 'cyber_cyan', 'vault_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrierWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.0,
      min: 1.4,
      max: 2.8,
      step: 0.1
    },
    beamCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 5,
      step: 1
    },
    hasOverheadBridge: {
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
      label: 'Crimson Security Checkpoint',
      values: { colorway: 'hazard_crimson', accentColor: '', barrierWidth: 2.0, beamCount: 4, hasOverheadBridge: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Corridor Gate',
      values: { colorway: 'cyber_cyan', accentColor: '', barrierWidth: 1.4, beamCount: 2, hasOverheadBridge: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Vault Lockdown',
      values: { colorway: 'vault_amber', accentColor: '', barrierWidth: 2.8, beamCount: 5, hasOverheadBridge: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Nighttime High-Alert Barrier',
      values: { colorway: 'hazard_crimson', accentColor: '#FF2A55', barrierWidth: 2.2, beamCount: 4, hasOverheadBridge: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open-Top Cyber Pylons',
      values: { colorway: 'cyber_cyan', accentColor: '#00E5FF', barrierWidth: 2.4, beamCount: 3, hasOverheadBridge: false, openAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'biometric_keycard_terminal',
    'wall_mounted_security_camera',
    'pressure_plate_trigger_pad',
    'hazard_floor_warning_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_crimson', 'cyber_cyan', 'vault_amber'], 'hazard_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrierWidth = clamp(options.barrierWidth, 1.4, 2.8, 2.0);
  const beamCount = clampInt(options.beamCount, 2, 5, 4);
  const hasOverheadBridge = options.hasOverheadBridge !== undefined ? Boolean(options.hasOverheadBridge) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barrierWidth, beamCount, hasOverheadBridge, openAmount, nightMode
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
    hazard_crimson: { body: '#4A5260', trim: '#2A2F38', metal: '#B4C0CE', brass: '#D4A24C', hazard: '#E8A825', laser: '#FF2A55', screen: '#1B2838' },
    cyber_cyan:     { body: '#3B485C', trim: '#222833', metal: '#C2CFDC', brass: '#7E93AD', hazard: '#38B6FF', laser: '#00E5FF', screen: '#122436' },
    vault_amber:    { body: '#524D46', trim: '#2C2A27', metal: '#B8B2A6', brass: '#DCA646', hazard: '#F28C28', laser: '#FF9E2C', screen: '#262018' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_crimson;
  const laserHex = resolveHex(accentColor, pal.laser);

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.48);
  const halfSpan = barrierWidth * 0.5;
  const pylonW = 0.34;
  const pylonD = 0.38;
  const plinthH = 0.14;
  const plinthW = pylonW + 0.12;
  const plinthD = pylonD + 0.14;
  const pylonH = 1.92;
  const capH = 0.12;
  const pylonTopY = plinthH + pylonH;
  const capTopY = pylonTopY + capH;
  const innerFaceX = halfSpan - pylonW * 0.5;
  const threshH = 0.055;
  const threshD = 0.34;
  const bridgeH = 0.20;
  const bridgeD = 0.28;
  const bridgeY = capTopY + bridgeH * 0.5 - 0.02;
  const termW = 0.25;
  const termH = 0.36;
  const termD = 0.12;
  const termY = plinthH + 1.06;
  const termZ = pylonD * 0.5 + termD * 0.5 - 0.014;
  const rCore = 0.011;
  const rHalo = 0.023;
  const rLens = 0.036;
  const rBeacon = 0.068;

  const L = strictLayout({
    smooth, halfSpan, pylonW, pylonD, plinthH, plinthW, plinthD,
    pylonH, capH, pylonTopY, capTopY, innerFaceX, threshH, threshD,
    bridgeH, bridgeD, bridgeY, termW, termH, termD, termY, termZ,
    rCore, rHalo, rLens, rBeacon, beamCount, hasOverheadBridge
  });

  const matBody = makeMat('mat_barrier_body', 'primary_surface', {
    color: pal.body, roughness: 0.48, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_barrier_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.05,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matMetal = makeMat('mat_barrier_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_barrier_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matHazard = makeMat('mat_barrier_hazard', 'cloth_accent', {
    color: pal.hazard, roughness: 0.68, metalness: 0.04
  });
  const matGlass = makeMat('mat_barrier_glass', 'glass_clear', {
    color: '#A8DCFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matLaserCore = makeMat('mat_barrier_laser', 'emissive_core', {
    color: laserHex, roughness: 0.14, metalness: 0.10,
    emissive: laserHex, emissiveIntensity: nightMode ? 1.45 : 0.85,
    dayEmissive: laserHex, dayEmissiveIntensity: 0.85,
    nightEmissive: laserHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLaserHalo = makeMat('mat_barrier_laser_halo', 'glass_clear', {
    color: laserHex, roughness: 0.12, metalness: 0.05,
    emissive: laserHex, emissiveIntensity: nightMode ? 0.85 : 0.45,
    dayEmissive: laserHex, dayEmissiveIntensity: 0.45,
    nightEmissive: laserHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true,
    transparent: true, opacity: 0.26, depthWrite: false, transparentLayer: 'outer'
  });
  registerMaterialEffect(matLaserCore, { pulseHz: 2.2, pulseAmpRange: [0.88, 1.32] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_crimson;
    const lHex = rHex(applied.accentColor, p.laser);
    if (matByName.mat_barrier_body) matByName.mat_barrier_body.color.set(p.body);
    if (matByName.mat_barrier_trim) matByName.mat_barrier_trim.color.set(p.trim);
    if (matByName.mat_barrier_metal) matByName.mat_barrier_metal.color.set(p.metal);
    if (matByName.mat_barrier_brass) matByName.mat_barrier_brass.color.set(p.brass);
    if (matByName.mat_barrier_hazard) matByName.mat_barrier_hazard.color.set(p.hazard);
    if (matByName.mat_barrier_laser) {
      matByName.mat_barrier_laser.color.set(lHex);
      setDayEmissive(matByName.mat_barrier_laser, lHex, 0.85);
      setNightEmissive(matByName.mat_barrier_laser, lHex, 1.45);
    }
    if (matByName.mat_barrier_laser_halo) {
      matByName.mat_barrier_laser_halo.color.set(lHex);
      setDayEmissive(matByName.mat_barrier_laser_halo, lHex, 0.45);
      setNightEmissive(matByName.mat_barrier_laser_halo, lHex, 0.85);
    }
  });

  // --- 1. Floor Threshold Plate & Armored Cable Ramps ---
  const threshSpan = Math.max(0.4, (L.halfSpan - L.plinthW * 0.5) * 2 + 0.06);
  const threshGeo = bakeConvexEdgeHighlight(makeRoundedBox(threshSpan, L.threshH, L.threshD, 0.012, 2, L.smooth, 0.92));
  const threshMesh = markNamedPart(makeMesh('barrier_threshold_plate', threshGeo, matTrim));
  threshMesh.position.set(0, L.threshH * 0.5, 0);
  animGroup.add(threshMesh);
  threshGeo.dispose();

  const threshRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(threshSpan - 0.08, 0.018, 0.11, 0.005, 1, 2.6));
  const threshRail = makeMesh('barrier_threshold_rail', threshRailGeo, matMetal);
  threshRail.position.set(0, L.threshH + 0.005, 0);
  animGroup.add(threshRail);
  threshRailGeo.dispose();

  const matHazardStripeDecal = makeCanvasDecal('mat_barrier_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.hazard;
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
    ctx2d.strokeStyle = '#181C22';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(3, 3, w - 6, h - 6);
  }, { width: 256, height: 64, roughness: 0.62, metalness: 0.08, transparent: false });

  mountSurfaceDecal('threshold_hazard_top', threshMesh, matHazardStripeDecal, [threshSpan * 0.84, 0.075], {
    face: '+y',
    offsetUV: [0, 0.105],
    surfaceOffset: 0.0045,
    parent: animGroup
  });
  mountSurfaceDecal('threshold_hazard_rear', threshMesh, matHazardStripeDecal, [threshSpan * 0.84, 0.075], {
    face: '+y',
    offsetUV: [0, -0.105],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // --- 2. Twin Armored Emitter Pylons (Left +X & Right -X) ---
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022, 2, L.smooth, 0.90));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW + 0.04, 0.085, L.pylonD + 0.04, 0.014, 2, L.smooth));
  const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, L.pylonH, L.pylonD, 0.024, 2, L.smooth, 0.92));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW + 0.02, L.capH, L.pylonD + 0.02, 0.020, 2, L.smooth, 0.84));
  const boltGeo = makeFaceted(new THREE.CylinderGeometry(0.018, 0.018, 0.024, 6));
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW * 0.62, 0.028, 0.052, 0.006, 1, 2.5));
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.18, 0], [L.rBeacon * 1.12, 0.032], [L.rBeacon * 0.92, 0.046], [0, 0.046]
  ], 14);
  const beaconCoreGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 0.56, 0], [L.rBeacon * 0.52, 0.075], [L.rBeacon * 0.24, 0.098], [0, 0.104]
  ], 12);
  const beaconDomeGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 0.92, 0], [L.rBeacon * 0.92, 0.068], [L.rBeacon * 0.72, 0.118], [L.rBeacon * 0.34, 0.142], [0, 0.148]
  ], 16);
  const cageRingGeo = new THREE.TorusGeometry(L.rBeacon * 0.96, 0.007, 6, 16);

  const pylonNodes = { l: null, r: null };
  const pylonMeshes = { l: null, r: null };

  for (const sgn of [1, -1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.halfSpan;
    const pGroup = new THREE.Group();
    pGroup.name = `pylon_group_${tag}`;
    pGroup.position.set(px, 0, 0);
    animGroup.add(pGroup);
    pylonNodes[tag] = pGroup;

    const plinth = markNamedPart(makeMesh(`pylon_base_${tag}`, plinthGeo, matTrim));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    pGroup.add(plinth);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`pylon_anchor_bolt_${tag}_${bx > 0 ? 'i' : 'o'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
        bolt.position.set(bx * (L.plinthW * 0.5 - 0.042), L.plinthH + 0.004, bz * (L.plinthD * 0.5 - 0.042));
        pGroup.add(bolt);
      }
    }

    const body = markNamedPart(makeMesh(`pylon_body_${tag}`, pylonGeo, matBody));
    body.position.set(0, L.plinthH + L.pylonH * 0.5, 0);
    pGroup.add(body);
    pylonMeshes[tag] = body;

    const lowerCollar = makeMesh(`pylon_collar_low_${tag}`, collarGeo, matTrim);
    lowerCollar.position.set(0, L.plinthH + 0.055, 0);
    pGroup.add(lowerCollar);

    const upperCollar = makeMesh(`pylon_collar_top_${tag}`, collarGeo, matMetal);
    upperCollar.position.set(0, L.pylonTopY - 0.055, 0);
    pGroup.add(upperCollar);

    const cap = markNamedPart(makeMesh(`pylon_cap_${tag}`, capGeo, matTrim));
    cap.position.set(0, L.pylonTopY + L.capH * 0.5, 0);
    pGroup.add(cap);

    // Inner recessed emitter channel facing across the barrier span
    const chFace = sgn > 0 ? '-x' : '+x';
    const chGeo = makeRecessedPanel(0.068, L.pylonH * 0.78, 0.16, 0.028, 0.042, 0.008, { upAxis: chFace });
    const chMesh = makeMesh(`pylon_emitter_channel_${tag}`, chGeo, matTrim);
    chMesh.position.set(-sgn * (L.pylonW * 0.5 - 0.016), L.plinthH + L.pylonH * 0.50, 0);
    pGroup.add(chMesh);
    chGeo.dispose();

    // Rear (-Z) cooling fins and armored power conduit for 360-degree back_34 polish
    for (let fi = 0; fi < 5; fi++) {
      const fin = makeMesh(`pylon_rear_fin_${tag}_${fi + 1}`, finGeo, matTrim);
      fin.position.set(0, L.plinthH + 0.34 + fi * 0.085, -(L.pylonD * 0.5 + 0.010));
      pGroup.add(fin);
    }

    const conduitPts = [
      [sgn * 0.085, L.plinthH + 0.02, -(L.pylonD * 0.5 - 0.01)],
      [sgn * 0.095, L.plinthH + 0.24, -(L.pylonD * 0.5 + 0.048)],
      [sgn * 0.095, L.pylonTopY - 0.28, -(L.pylonD * 0.5 + 0.048)],
      [sgn * 0.075, L.pylonTopY - 0.10, -(L.pylonD * 0.5 - 0.01)]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, [0.022, 0.020, 0.020, 0.022], 14, 8);
    const conduitMesh = makeMesh(`pylon_rear_conduit_${tag}`, conduitGeo, matMetal);
    pGroup.add(conduitMesh);
    conduitGeo.dispose();

    // Outer-side armored rib plate
    const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, L.pylonH * 0.56, L.pylonD * 0.44, 0.008, 1, 2.6));
    const sidePlate = makeMesh(`pylon_side_armor_${tag}`, sidePlateGeo, matHazard);
    sidePlate.position.set(sgn * (L.pylonW * 0.5 - 0.004), L.plinthH + L.pylonH * 0.52, 0);
    pGroup.add(sidePlate);
    sidePlateGeo.dispose();

    // Top warning beacon assembly
    const beaconBase = makeMesh(`beacon_base_${tag}`, beaconBaseGeo, matMetal);
    beaconBase.position.set(0, L.capTopY - 0.008, 0);
    pGroup.add(beaconBase);

    const beaconCore = makeMesh(`beacon_core_${tag}`, beaconCoreGeo, matLaserCore, false);
    beaconCore.position.set(0, L.capTopY + 0.032, 0);
    pGroup.add(beaconCore);

    const beaconDome = makeMesh(`beacon_dome_${tag}`, beaconDomeGeo, matGlass, false);
    beaconDome.position.set(0, L.capTopY + 0.034, 0);
    pGroup.add(beaconDome);

    const cageRing = makeMesh(`beacon_cage_${tag}`, cageRingGeo, matBrass);
    cageRing.rotation.x = Math.PI * 0.5;
    cageRing.position.set(0, L.capTopY + 0.088, 0);
    pGroup.add(cageRing);

    // Front hazard decal strip on lower pylon body
    mountSurfaceDecal(`pylon_hazard_front_${tag}`, body, matHazardStripeDecal, [L.pylonW * 0.72, 0.095], {
      face: '+z',
      offsetUV: [0, -L.pylonH * 0.34],
      surfaceOffset: 0.005,
      parent: pGroup
    });
  }
  plinthGeo.dispose(); collarGeo.dispose(); pylonGeo.dispose(); capGeo.dispose();
  boltGeo.dispose(); finGeo.dispose(); beaconBaseGeo.dispose(); beaconCoreGeo.dispose();
  beaconDomeGeo.dispose(); cageRingGeo.dispose();

  // --- 3. Laser Emitter Pods & Multi-Tier Energy Beams (core_pivot) ---
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.plinthH + L.pylonH * 0.50, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-5, 5] }
  }));

  const lensGeo = makeLatheProfile([
    [0, 0], [L.rLens, 0], [L.rLens, 0.026], [L.rLens * 0.76, 0.056],
    [L.rLens * 0.54, 0.068], [0, 0.068]
  ], 12);
  const beamSpan = Math.max(0.2, L.innerFaceX * 2 - 0.06);
  const beamCoreGeo = new THREE.CylinderGeometry(L.rCore, L.rCore, beamSpan, 10, 1, false);
  const beamHaloGeo = new THREE.CylinderGeometry(L.rHalo, L.rHalo, beamSpan - 0.02, 12, 1, false);
  const beamYMin = L.plinthH + 0.34;
  const beamYMax = L.pylonTopY - 0.32;

  for (let i = 0; i < L.beamCount; i++) {
    const t = L.beamCount > 1 ? i / (L.beamCount - 1) : 0.5;
    const by = beamYMin + t * (beamYMax - beamYMin);
    const localY = by - (L.plinthH + L.pylonH * 0.50);

    for (const sgn of [1, -1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const lens = makeMesh(`emitter_lens_${tag}_${i + 1}`, lensGeo, matBrass);
      lens.rotation.z = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      lens.position.set(sgn * (L.innerFaceX + 0.008), by, 0);
      animGroup.add(lens);
    }

    const coreBeam = makeMesh(`laser_beam_core_${i + 1}`, beamCoreGeo, matLaserCore, false);
    coreBeam.rotation.z = Math.PI * 0.5;
    coreBeam.position.set(0, localY, 0);
    corePivot.add(coreBeam);

    const haloBeam = makeMesh(`laser_beam_halo_${i + 1}`, beamHaloGeo, matLaserHalo, false);
    haloBeam.rotation.z = Math.PI * 0.5;
    haloBeam.position.set(0, localY, 0);
    corePivot.add(haloBeam);
  }
  lensGeo.dispose(); beamCoreGeo.dispose(); beamHaloGeo.dispose();

  // --- 4. Hero Asymmetric Biometric Control Terminal + Hinged Override Hatch & Lever (Left +X Pylon) ---
  const termHost = pylonNodes.l;
  const termGeo = makeRecessedPanel(L.termW, L.termH, L.termD, 0.026, 0.048, 0.010, { upAxis: '+z' });
  const termMesh = markNamedPart(makeMesh('security_control_terminal', termGeo, matTrim));
  termMesh.position.set(0, L.termY, L.termZ);
  termHost.add(termMesh);
  termGeo.dispose();

  const matScreenDecal = makeCanvasDecal('mat_terminal_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screen;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = laserHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = laserHex;
    ctx2d.fillRect(22, 24, w - 44, 34);
    ctx2d.fillStyle = '#0F151D';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LOCKED', w * 0.5, 42, w - 56);
    ctx2d.strokeStyle = '#62B6FF';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(28, 76, w - 56, 94);
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        ctx2d.fillStyle = (r === 1 && c === 1) ? laserHex : '#4C647D';
        ctx2d.fillRect(42 + c * 62, 88 + r * 26, 46, 16);
      }
    }
    ctx2d.fillStyle = '#D8E6F2';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('SEC-04 ACTIVE', w * 0.5, 206, w - 44);
  }, {
    width: 256, height: 256, roughness: 0.22, metalness: 0.08, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.28,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.72
  });

  mountSurfaceDecal('terminal_screen_display', termMesh, matScreenDecal, [L.termW * 0.74, L.termH * 0.76], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.044,
    surfaceOffset: 0.004,
    parent: termHost
  });

  // Articulated protective access door on right edge of terminal (Zeroed Rest Pose)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', termHost, [
    L.termW * 0.5 - 0.012,
    L.termY,
    L.termZ + L.termD * 0.5 + 0.008
  ], {
    role: 'access_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 110] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_r_open_offset', { rot: [0, openAmount * 1.65, 0] });

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.termW * 0.94, L.termH * 0.90, 0.020, 0.006, 1, 2.6));
  const doorPanel = markNamedPart(makeMesh('terminal_access_door', doorPanelGeo, matMetal));
  doorPanel.position.set(-(L.termW * 0.47 - 0.008), 0, 0.008);
  doorOffset.add(doorPanel);
  doorPanelGeo.dispose();

  const doorWindowGeo = makeRoundedBox(L.termW * 0.56, L.termH * 0.42, 0.024, 0.005, 1, 2.4);
  const doorWindow = makeMesh('terminal_door_viewport', doorWindowGeo, matGlass, false);
  doorWindow.position.set(-(L.termW * 0.47 - 0.008), 0.045, 0.009);
  doorOffset.add(doorWindow);
  doorWindowGeo.dispose();

  const doorHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.088, 0.026, 0.005, 1, 2.6));
  const doorHandle = makeMesh('terminal_door_handle', doorHandleGeo, matBrass);
  doorHandle.position.set(-(L.termW * 0.84), 0, 0.022);
  doorOffset.add(doorHandle);
  doorHandleGeo.dispose();

  // High-contrast mechanical override lever on outer +X flank of Left pylon
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', termHost, [
    L.pylonW * 0.5 + 0.014,
    L.termY - 0.04,
    0.04
  ], {
    role: 'override_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 75] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [openAmount * 1.18, 0, 0] });

  const leverHubGeo = makeLatheProfile([[0, 0], [0.044, 0], [0.040, 0.032], [0, 0.034]], 10);
  const leverHub = makeMesh('override_lever_hub', leverHubGeo, matMetal);
  leverHub.rotation.z = -Math.PI * 0.5;
  leverHub.position.set(-0.010, 0, 0);
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  makeStrutBetween('override_lever_shaft', [0.020, 0, 0], [0.036, 0.18, 0.04], [0.012, 0.010], matMetal, { embed: 0.010, parent: leverOffset });
  const leverGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.036, 0.036, 0.010, 1, 2.4));
  const leverGrip = markNamedPart(makeMesh('override_lever_grip', leverGripGeo, matHazard));
  leverGrip.position.set(0.048, 0.185, 0.042);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // --- 5. Optional Overhead Sensor Gantry Bridge ---
  let bridgeMesh = null;
  if (L.hasOverheadBridge) {
    const bridgeSpan = barrierWidth + L.pylonW * 0.84;
    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(bridgeSpan, L.bridgeH, L.bridgeD, 0.022, 2, L.smooth));
    bridgeMesh = markNamedPart(makeMesh('barrier_overhead_gantry', bridgeGeo, matBody));
    bridgeMesh.position.set(0, L.bridgeY, 0);
    animGroup.add(bridgeMesh);
    bridgeGeo.dispose();

    const gantryTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(bridgeSpan - 0.16, 0.036, L.bridgeD + 0.024, 0.008, 1, 2.6));
    const gantryTrim = makeMesh('barrier_gantry_trim', gantryTrimGeo, matTrim);
    gantryTrim.position.set(0, L.bridgeY + L.bridgeH * 0.5 - 0.010, 0);
    animGroup.add(gantryTrim);
    gantryTrimGeo.dispose();

    const sensorPodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.14, 0.03], [0.14, 0.03], [0.10, -0.06], [-0.10, -0.06]],
      0.16, 0.010, { axis: 'z', cornerRadius: 0.010, bevelSegments: 1 }
    ));
    const sensorPod = markNamedPart(makeMesh('gantry_optical_scanner', sensorPodGeo, matTrim));
    sensorPod.position.set(0, L.bridgeY - L.bridgeH * 0.5 - 0.012, 0);
    animGroup.add(sensorPod);
    sensorPodGeo.dispose();

    const scannerEyeGeo = new THREE.SphereGeometry(0.032, 12, 8);
    const scannerEye = makeMesh('gantry_scanner_lens', scannerEyeGeo, matLaserCore, false);
    scannerEye.position.set(0, L.bridgeY - L.bridgeH * 0.5 - 0.056, 0);
    animGroup.add(scannerEye);
    scannerEyeGeo.dispose();

    for (const sgn of [1, -1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      makeStrutBetween(
        `gantry_gusset_${tag}`,
        [sgn * (L.innerFaceX + 0.02), L.pylonTopY - 0.22, 0],
        [sgn * (L.innerFaceX - 0.22), L.bridgeY - L.bridgeH * 0.35, 0],
        [0.022, 0.022],
        matMetal,
        { embed: 0.024, radialSeg: 8, parent: animGroup }
      );
    }

    const matSignDecal = makeCanvasDecal('mat_gantry_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E242D';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.hazard;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = pal.hazard;
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('RESTRICTED // LASER', w * 0.5, h * 0.52, w - 48);
    }, {
      width: 512, height: 128, roughness: 0.42, metalness: 0.12, transparent: false,
      dayEmissive: pal.hazard, dayEmissiveIntensity: 0.14,
      nightEmissive: pal.hazard, nightEmissiveIntensity: 0.45
    });

    const signW = Math.min(1.15, bridgeSpan * 0.52);
    mountSurfaceDecal('gantry_sign_front', bridgeMesh, matSignDecal, [signW, L.bridgeH * 0.68], {
      face: '+z',
      surfaceOffset: 0.005,
      parent: animGroup
    });
    mountSurfaceDecal('gantry_sign_back', bridgeMesh, matSignDecal, [signW, L.bridgeH * 0.68], {
      face: '-z',
      surfaceOffset: 0.005,
      parent: animGroup
    });
  }

  // --- 6. Standard Sockets & Analytical Colliders ---
  addSocket('slot_1', termHost, [0, L.termY - 0.24, L.pylonD * 0.5 + 0.025], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.threshH + 0.015, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status', 'prop_small']
  });
  addSocket('top_stack', pylonNodes.r, [0, L.capTopY + 0.16, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(pylonNodes.l, { name: 'col_pylon_l', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(pylonNodes.r, { name: 'col_pylon_r', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(threshMesh, { name: 'col_threshold', type: 'box', parentNode: animGroup, layer: 'prop' });
  if (bridgeMesh) {
    addAutoCollider(bridgeMesh, { name: 'col_overhead_gantry', type: 'box', parentNode: animGroup, layer: 'prop' });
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