// Asset: walker_mobility_frame | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Ergonomic folding medical walker mobility frame with articulated side frames, release latch, casters/glides & organizer basket.

export const meta = {
  id: 'walker_mobility_frame',
  name: 'Walker Mobility Frame',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'foldable_frame', 'medical_mobility_aid', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'walker', 'mobility', 'rehab', 'furniture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Front crossbar organizer rim for clip-on medical accessories or trays',
    interior_socket: 'Inside front organizer basket cavity for hydration bottles or patient charts',
    top_stack: 'Upper front crossbar mount for small pouches or status beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_silver',
      options: ['clinical_silver', 'rehab_teal', 'matte_graphite']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.60,
      min: 0.54,
      max: 0.66,
      step: 0.02
    },
    mobilityConfig: {
      type: 'select',
      group: 'structure',
      default: 'caster_basket',
      options: ['caster_basket', 'caster_minimal', 'glide_basket', 'glide_minimal']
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
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Caster Walker',
      values: { colorway: 'clinical_silver', accentColor: '', frameWidth: 0.60, mobilityConfig: 'caster_basket', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Glide Frame',
      values: { colorway: 'rehab_teal', accentColor: '', frameWidth: 0.54, mobilityConfig: 'glide_minimal', openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Bariatric Folded Walker',
      values: { colorway: 'matte_graphite', accentColor: '', frameWidth: 0.66, mobilityConfig: 'caster_basket', openAmount: 0.8, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Night Ward Patrol Frame',
      values: { colorway: 'clinical_silver', accentColor: '#00E5FF', frameWidth: 0.60, mobilityConfig: 'glide_basket', openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Rehab Caster',
      values: { colorway: 'rehab_teal', accentColor: '#FF9E2C', frameWidth: 0.62, mobilityConfig: 'caster_minimal', openAmount: 0.6, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'hospital_iv_drip_stand',
    'clinical_rolling_stool',
    'medical_vital_monitor_cart',
    'rehab_folding_wheelchair'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_silver', 'rehab_teal', 'matte_graphite'], 'clinical_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameWidth = clamp(options.frameWidth, 0.54, 0.66, 0.60);
  const mobilityConfig = pick(options.mobilityConfig, ['caster_basket', 'caster_minimal', 'glide_basket', 'glide_minimal'], 'caster_basket');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameWidth, mobilityConfig, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    clinical_silver: { frame: '#C8D3DC', trim: '#E8EEF2', grip: '#3A424D', metal: '#B8C4D0', fabric: '#3B78A8', latch: '#FF9E2C', led: '#00E5FF', bottle: '#6BC5E8' },
    rehab_teal:      { frame: '#4FA3A5', trim: '#EEF4F6', grip: '#2F3840', metal: '#C2CDD8', fabric: '#2E5E6E', latch: '#FF9E2C', led: '#00E5FF', bottle: '#8FD3F4' },
    matte_graphite:  { frame: '#454E5A', trim: '#707B8A', grip: '#262B32', metal: '#B8C4D0', fabric: '#4A5568', latch: '#E5484D', led: '#FF9E2C', bottle: '#56A846' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_silver;
  const ledHex = resolveHex(accentColor, pal.led);
  const latchHex = resolveHex(accentColor, pal.latch);

  const hasCasters = mobilityConfig === 'caster_basket' || mobilityConfig === 'caster_minimal';
  const hasBasket = mobilityConfig === 'caster_basket' || mobilityConfig === 'glide_basket';

  const S = scaleVal;
  const frameW = frameWidth * S;
  const halfW = frameW * 0.5;
  const frameH = 0.86 * S;
  const frameD = 0.46 * S;
  const halfD = frameD * 0.5;
  const hingeX = halfW * 0.90;
  const upperBarY = frameH - 0.13 * S;
  const lowerBarY = 0.36 * S;
  const legSleeveY = 0.25 * S;
  const rTube = 0.0145 * S;
  const rLower = 0.0115 * S;
  const rWheel = 0.060 * S;
  const tireW = 0.024 * S;
  const rGrip = 0.021 * S;
  const basketW = frameW * 0.56;
  const basketH = 0.18 * S;
  const basketD = 0.14 * S;
  const foldMaxRad = 0.54;

  const L = strictLayout({
    S, frameW, halfW, frameH, frameD, halfD, hingeX,
    upperBarY, lowerBarY, legSleeveY, rTube, rLower, rWheel, tireW, rGrip,
    basketW, basketH, basketD, foldMaxRad, hasCasters, hasBasket
  });

  const matFrame = makeMat('mat_walker_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_walker_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.42, metalness: 0.04
  });
  const matGrip = makeMat('mat_walker_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matHardware = makeMat('mat_walker_hardware', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matFabric = makeMat('mat_walker_fabric', 'cloth_accent', {
    color: pal.fabric, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matLatch = makeMat('mat_walker_latch', 'secondary_trim', {
    color: latchHex, roughness: 0.36, metalness: 0.06
  });
  const matBottle = makeMat('mat_walker_bottle', 'glass_clear', {
    color: pal.bottle, roughness: 0.14, metalness: 0.12
  });
  const matLed = makeMat('mat_walker_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.05,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_silver;
    const lHex = rHex(applied.accentColor, p.led);
    const aHex = rHex(applied.accentColor, p.latch);
    if (matByName.mat_walker_frame) matByName.mat_walker_frame.color.set(p.frame);
    if (matByName.mat_walker_trim) matByName.mat_walker_trim.color.set(p.trim);
    if (matByName.mat_walker_grip) matByName.mat_walker_grip.color.set(p.grip);
    if (matByName.mat_walker_hardware) matByName.mat_walker_hardware.color.set(p.metal);
    if (matByName.mat_walker_fabric) matByName.mat_walker_fabric.color.set(p.fabric);
    if (matByName.mat_walker_latch) matByName.mat_walker_latch.color.set(aHex);
    if (matByName.mat_walker_bottle) matByName.mat_walker_bottle.color.set(p.bottle);
    if (matByName.mat_walker_led) {
      matByName.mat_walker_led.color.set(lHex);
      setDayEmissive(matByName.mat_walker_led, lHex, 0.18);
      setNightEmissive(matByName.mat_walker_led, lHex, 1.45);
    }
  });

  // ---- Front Crossbar Assembly (Stationary on animGroup) ----
  const upperBarGeo = makeTaperedTube([
    [-L.hingeX, L.upperBarY, L.halfD],
    [-L.hingeX * 0.45, L.upperBarY, L.halfD + 0.022 * S],
    [0, L.upperBarY, L.halfD + 0.028 * S],
    [L.hingeX * 0.45, L.upperBarY, L.halfD + 0.022 * S],
    [L.hingeX, L.upperBarY, L.halfD]
  ], L.rTube, 18, 10);
  const upperBar = markNamedPart(makeMesh('walker_upper_crossbar', upperBarGeo, matFrame));
  animGroup.add(upperBar);
  upperBarGeo.dispose();

  const lowerBarGeo = makeTaperedTube([
    [-L.hingeX, L.lowerBarY, L.halfD],
    [-L.hingeX * 0.45, L.lowerBarY, L.halfD + 0.014 * S],
    [0, L.lowerBarY, L.halfD + 0.018 * S],
    [L.hingeX * 0.45, L.lowerBarY, L.halfD + 0.014 * S],
    [L.hingeX, L.lowerBarY, L.halfD]
  ], L.rTube * 0.88, 16, 10);
  const lowerBar = markNamedPart(makeMesh('walker_lower_crossbar', lowerBarGeo, matFrame));
  animGroup.add(lowerBar);
  lowerBarGeo.dispose();

  const latchHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.056 * S, 0.052 * S, 0.012 * S, 2, 2.4));
  const latchHousing = markNamedPart(makeMesh('walker_latch_housing', latchHousingGeo, matTrim));
  latchHousing.position.set(0, L.upperBarY, L.halfD + 0.028 * S);
  animGroup.add(latchHousing);
  latchHousingGeo.dispose();

  const matBadge = makeCanvasDecal('mat_walker_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EEF4F8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B78A8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E5484D';
    ctx2d.fillRect(22, 34, 14, 44);
    ctx2d.fillRect(7, 49, 44, 14);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('CLINIC-04', 64, 54, w - 78);
    ctx2d.fillStyle = '#475569';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('MAX 135 KG', 64, 84, w - 78);
  }, { width: 256, height: 112, roughness: 0.34, metalness: 0.08 });
  mountSurfaceDecal('walker_front_badge', latchHousing, matBadge, [0.092 * S, 0.040 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ledStripGeo = makeRoundedBox(0.072 * S, 0.011 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const ledStrip = markNamedPart(makeMesh('walker_night_led_strip', ledStripGeo, matLed, false));
  ledStrip.position.set(0, L.upperBarY - 0.028 * S, L.halfD + 0.048 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  const lowerGussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.042 * S, 0.040 * S, 0.009 * S, 2, 2.5));
  const lowerGusset = makeMesh('walker_lower_center_collar', lowerGussetGeo, matTrim);
  lowerGusset.position.set(0, L.lowerBarY, L.halfD + 0.018 * S);
  animGroup.add(lowerGusset);
  lowerGussetGeo.dispose();

  // Hinged Quick-Release Folding Paddle (lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.upperBarY + 0.026 * S, L.halfD + 0.028 * S], {
    role: 'release_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-openAmount * 0.58, 0, 0] });
  const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.016 * S, 0.042 * S, 0.006 * S, 2, 2.4));
  const paddleMesh = markNamedPart(makeMesh('walker_release_paddle', paddleGeo, matLatch));
  paddleMesh.position.set(0, 0.008 * S, -0.008 * S);
  leverOff.add(paddleMesh);
  paddleGeo.dispose();

  // Vertical Hinge Knuckles at Front Left / Right
  const knuckleGeo = makeLatheProfile([
    [0, -0.032 * S], [0.023 * S, -0.032 * S], [0.025 * S, -0.022 * S],
    [0.025 * S, 0.022 * S], [0.023 * S, 0.032 * S], [0, 0.032 * S]
  ], 12);
  const boltCapGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.012 * S, 0.008 * S], [0, 0.011 * S]
  ], 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    for (const [kTag, ky] of [['up', L.upperBarY], ['low', L.lowerBarY]]) {
      const knuckle = makeMesh(`walker_hinge_${kTag}_${tag}`, knuckleGeo, matTrim);
      knuckle.position.set(sgn * L.hingeX, ky, L.halfD);
      const cap = makeMesh(`walker_hinge_bolt_${kTag}_${tag}`, boltCapGeo, matHardware);
      cap.position.set(sgn * L.hingeX, ky + 0.030 * S, L.halfD);
      animGroup.add(knuckle, cap);
    }
  }
  knuckleGeo.dispose();
  boltCapGeo.dispose();

  // ---- Shared Side-Frame Geometries ----
  const sleeveGeo = makeLatheProfile([
    [0, 0], [0.021 * S, 0], [0.023 * S, 0.012 * S],
    [0.021 * S, 0.042 * S], [0.017 * S, 0.052 * S], [0, 0.052 * S]
  ], 12);
  const detentGeo = new THREE.SphereGeometry(0.0055 * S, 6, 6);
  const ferruleGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.025 * S, 0.010 * S],
    [0.021 * S, 0.026 * S], [0.016 * S, 0.046 * S], [0, 0.046 * S]
  ], 12);
  const gripLen = L.frameD - 0.18 * S;
  const gripGeo = makeLatheProfile([
    [0, -gripLen * 0.5], [L.rGrip * 1.12, -gripLen * 0.5], [L.rGrip * 1.14, -gripLen * 0.44],
    [L.rGrip * 0.96, -gripLen * 0.36], [L.rGrip * 1.15, 0],
    [L.rGrip * 0.96, gripLen * 0.36], [L.rGrip * 1.14, gripLen * 0.44],
    [L.rGrip * 1.12, gripLen * 0.5], [0, gripLen * 0.5]
  ], 14);
  const wheelTireGeo = makeLatheProfile([
    [0, -L.tireW * 0.5], [L.rWheel * 0.92, -L.tireW * 0.5], [L.rWheel, -L.tireW * 0.25],
    [L.rWheel, L.tireW * 0.25], [L.rWheel * 0.92, L.tireW * 0.5], [0, L.tireW * 0.5]
  ], 18);
  const wheelHubGeo = makeLatheProfile([
    [0, -L.tireW * 0.56], [L.rWheel * 0.62, -L.tireW * 0.56], [L.rWheel * 0.62, L.tireW * 0.56], [0, L.tireW * 0.56]
  ], 14);
  const axleGeo = makeLatheProfile([
    [0, -0.026 * S], [0.006 * S, -0.026 * S], [0.006 * S, 0.026 * S], [0, 0.026 * S]
  ], 8);
  const skiGlideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.088 * S, 0.009 * S, 2, 2.4));

  // ---- Articulated Left (+X) & Right (-X) Folding Side Frames ----
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sidePivot = markNamedPart(mountPivotAtLocal(`side_frame_${tag}_pivot`, animGroup, [sgn * L.hingeX, 0, L.halfD], {
      role: 'folding_side_frame',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: sgn > 0 ? { y: [0, 35] } : { y: [-35, 0] },
      defaultOpenRatio: openAmount
    }));
    const sideOff = makeOffsetGroup(sidePivot, `side_frame_${tag}_offset`, {
      rot: [0, sgn * openAmount * L.foldMaxRad, 0]
    });

    const rearX = sgn * 0.032 * S;
    const midX = sgn * 0.016 * S;
    const uFrameGeo = makeTaperedTube([
      [0, L.legSleeveY, 0],
      [0, L.frameH - 0.075 * S, 0],
      [0, L.frameH - 0.010 * S, -0.048 * S],
      [midX, L.frameH, -L.frameD * 0.5],
      [rearX, L.frameH - 0.010 * S, -L.frameD + 0.048 * S],
      [rearX, L.frameH - 0.075 * S, -L.frameD],
      [rearX, L.legSleeveY, -L.frameD]
    ], L.rTube, 26, 10);
    const uFrame = markNamedPart(makeMesh(`walker_side_tube_${tag}`, uFrameGeo, matFrame));
    sideOff.add(uFrame);
    uFrameGeo.dispose();

    // Handgrip on Top Rail
    const grip = markNamedPart(makeMesh(`walker_handgrip_${tag}`, gripGeo, matGrip));
    grip.rotation.x = Math.PI * 0.5;
    grip.rotation.y = -sgn * 0.068;
    grip.position.set(midX, L.frameH, -L.frameD * 0.5);
    sideOff.add(grip);

    // Side Horizontal Brace & Diagonal Stabilizer
    makeStrutBetween(`walker_side_brace_${tag}`, [0, 0.44 * S, 0], [rearX, 0.44 * S, -L.frameD], L.rTube * 0.78, matFrame, { parent: sideOff, embed: 0.012 * S });
    makeStrutBetween(`walker_side_gusset_${tag}`, [0, 0.30 * S, 0], [rearX * 0.45, 0.44 * S, -L.frameD * 0.42], L.rTube * 0.65, matFrame, { parent: sideOff, embed: 0.012 * S });

    // Front & Rear Telescoping Lower Legs
    const frontFootY = L.hasCasters ? L.rWheel * 2 + 0.016 * S : 0.036 * S;
    const rearFootY = L.hasCasters ? 0.020 * S : 0.036 * S;

    for (const [legTag, lx, lz, footY, isFront] of [['front', 0, 0, frontFootY, true], ['rear', rearX, -L.frameD, rearFootY, false]]) {
      const sleeve = makeMesh(`walker_sleeve_${legTag}_${tag}`, sleeveGeo, matTrim);
      sleeve.position.set(lx, L.legSleeveY - 0.014 * S, lz);
      sideOff.add(sleeve);

      const lowerLegGeo = makeLatheProfile([
        [0, footY - 0.008 * S], [L.rLower, footY - 0.008 * S],
        [L.rLower, L.legSleeveY + 0.030 * S], [0, L.legSleeveY + 0.030 * S]
      ], 10);
      const lowerLeg = makeMesh(`walker_lower_leg_${legTag}_${tag}`, lowerLegGeo, matHardware);
      lowerLeg.position.set(lx, 0, lz);
      sideOff.add(lowerLeg);
      lowerLegGeo.dispose();

      // Height-adjustment detent push-pins
      for (let d = 0; d < 3; d++) {
        const py = footY + 0.035 * S + d * 0.034 * S;
        if (py < L.legSleeveY - 0.022 * S) {
          const pin = makeMesh(`walker_detent_${legTag}_${tag}_${d}`, detentGeo, matHardware);
          pin.position.set(lx + sgn * (L.rLower + 0.002 * S), py, lz);
          sideOff.add(pin);
        }
      }

      if (L.hasCasters && isFront) {
        const forkCrown = makeMesh(`walker_caster_crown_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.038 * S, 0.007 * S, 2, 2.4)), matTrim);
        forkCrown.position.set(lx, L.rWheel * 2 + 0.010 * S, lz);
        sideOff.add(forkCrown);

        for (const fx of [-1, 1]) {
          makeStrutBetween(
            `walker_caster_fork_${tag}_${fx > 0 ? 'i' : 'o'}`,
            [lx + fx * 0.018 * S, L.rWheel * 2 + 0.006 * S, lz],
            [lx + fx * 0.019 * S, L.rWheel, lz],
            0.0065 * S, matHardware, { parent: sideOff, embed: 0.008 * S }
          );
        }

        const tire = markNamedPart(makeMesh(`walker_wheel_tire_${tag}`, wheelTireGeo, matGrip));
        tire.rotation.z = Math.PI * 0.5;
        tire.position.set(lx, L.rWheel, lz);
        const hub = makeMesh(`walker_wheel_hub_${tag}`, wheelHubGeo, matTrim);
        hub.rotation.z = Math.PI * 0.5;
        hub.position.set(lx, L.rWheel, lz);
        const axle = makeMesh(`walker_wheel_axle_${tag}`, axleGeo, matHardware);
        axle.rotation.z = Math.PI * 0.5;
        axle.position.set(lx, L.rWheel, lz);
        sideOff.add(tire, hub, axle);
      } else if (L.hasCasters && !isFront) {
        const ski = markNamedPart(makeMesh(`walker_rear_glide_${tag}`, skiGlideGeo, matGrip));
        ski.position.set(lx, 0.011 * S, lz - 0.008 * S);
        const skiCollar = makeMesh(`walker_rear_glide_collar_${tag}`, ferruleGeo, matTrim);
        skiCollar.position.set(lx, 0.014 * S, lz);
        sideOff.add(ski, skiCollar);
      } else {
        const ferrule = makeMesh(`walker_ferrule_${legTag}_${tag}`, ferruleGeo, matGrip);
        ferrule.position.set(lx, 0, lz);
        sideOff.add(ferrule);
      }
    }

    // Subtle Asymmetric Clinical Accessories
    if (sgn < 0) {
      const caneClip = makeMesh('walker_cane_holder_clip', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.038 * S, 0.008 * S, 2, 2.4)), matTrim);
      caneClip.position.set(rearX - 0.018 * S, 0.56 * S, -L.frameD);
      sideOff.add(caneClip);
    } else {
      const callClip = makeMesh('walker_call_lanyard_clip', bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.034 * S, 0.028 * S, 0.007 * S, 2, 2.4)), matLatch);
      callClip.position.set(0.016 * S, L.frameH - 0.095 * S, 0);
      sideOff.add(callClip);
    }
  }

  sleeveGeo.dispose();
  detentGeo.dispose();
  ferruleGeo.dispose();
  gripGeo.dispose();
  wheelTireGeo.dispose();
  wheelHubGeo.dispose();
  axleGeo.dispose();
  skiGlideGeo.dispose();

  // ---- Optional Front Organizer Basket & Accessories (hasBasket) ----
  const basketZ = L.halfD + 0.036 * S + L.basketD * 0.5;
  const basketY = L.upperBarY - 0.125 * S;
  if (L.hasBasket) {
    const basketGeo = makeRecessedPanel(L.basketW, L.basketH, L.basketD, 0.016 * S, L.basketH * 0.80, 0.008 * S, { upAxis: '+y' });
    const basketMesh = markNamedPart(makeMesh('walker_front_basket', basketGeo, matTrim));
    basketMesh.position.set(0, basketY, basketZ);
    animGroup.add(basketMesh);
    basketGeo.dispose();

    const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.068 * S, 0.044 * S, 0.007 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
      const hook = makeMesh(`walker_basket_hook_${sx > 0 ? 'l' : 'r'}`, hookGeo, matGrip);
      hook.position.set(sx * (L.basketW * 0.34), L.upperBarY - 0.018 * S, L.halfD + 0.034 * S);
      animGroup.add(hook);
    }
    hookGeo.dispose();

    const pouchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.basketW * 0.82, L.basketH * 0.66, 0.028 * S, 0.009 * S, 2, 2.3));
    const pouch = markNamedPart(makeMesh('walker_front_pouch', pouchGeo, matFabric));
    pouch.position.set(0, basketY - 0.010 * S, basketZ + L.basketD * 0.5 + 0.008 * S);
    animGroup.add(pouch);
    pouchGeo.dispose();

    const zipPull = makeMesh('walker_pouch_zipper_tab', makeRoundedBox(0.028 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.5), matHardware);
    zipPull.position.set(L.basketW * 0.24, basketY + L.basketH * 0.22, basketZ + L.basketD * 0.5 + 0.024 * S);
    animGroup.add(zipPull);

    const cavityFloorY = basketY - L.basketH * 0.5 + L.basketH * 0.20;
    const bottleGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0], [0.034 * S, 0.015 * S], [0.034 * S, 0.145 * S],
      [0.020 * S, 0.172 * S], [0.020 * S, 0.195 * S], [0, 0.195 * S]
    ], 14);
    const bottle = markNamedPart(makeMesh('walker_hydration_bottle', bottleGeo, matBottle));
    bottle.position.set(L.basketW * 0.22, cavityFloorY, basketZ);
    bottle.rotation.z = -0.06;
    const capGeo = makeLatheProfile([
      [0, 0], [0.023 * S, 0], [0.023 * S, 0.024 * S], [0, 0.024 * S]
    ], 12);
    const bottleCap = makeMesh('walker_bottle_cap', capGeo, matLatch);
    bottleCap.position.set(L.basketW * 0.22 + 0.011 * S, cavityFloorY + 0.192 * S, basketZ);
    bottleCap.rotation.z = -0.06;
    animGroup.add(bottle, bottleCap);
    bottleGeo.dispose();
    capGeo.dispose();

    const chartGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.155 * S, 0.016 * S, 0.005 * S, 1, 2.5));
    const chart = makeMesh('walker_patient_chart', chartGeo, matFabric);
    chart.position.set(-L.basketW * 0.18, cavityFloorY + 0.075 * S, basketZ - 0.010 * S);
    chart.rotation.set(-0.10, 0.08, 0.05);
    animGroup.add(chart);
    chartGeo.dispose();
  }

  // ---- Sockets & Colliders ----
  addSocket('tabletop_center', animGroup, [0, L.upperBarY + 0.024 * S, L.halfD + 0.030 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.hasBasket ? basketY : L.upperBarY - 0.06 * S, L.hasBasket ? basketZ : L.halfD + 0.030 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.upperBarY + 0.044 * S, L.halfD + 0.028 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_walker_frame',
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