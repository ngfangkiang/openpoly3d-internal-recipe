// Asset: weighted_medicine_ball | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center
// Tactile pro-grade weighted medicine ball with ribbed seams, knurled tread pads, optional dual grip handles & steel storage cradle.

export const meta = {
  id: 'weighted_medicine_ball',
  name: 'Weighted Medicine Ball',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'gym_equipment', 'grabbable_prop', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'medicine_ball', 'weights', 'training', 'rubber', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top pole center of the medicine ball for status signifiers or small prop placement',
    front_entry: 'Front-facing interaction anchor for gym training station alignment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pro_obsidian',
      options: ['pro_obsidian', 'athletic_cobalt', 'crimson_slam']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ballDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.44,
      step: 0.02
    },
    hasGripHandles: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStorageCradle: {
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
      label: 'Pro Obsidian 12KG Ball',
      values: {
        colorway: 'pro_obsidian',
        accentColor: '',
        ballDiameter: 0.36,
        hasGripHandles: true,
        hasStorageCradle: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact 6KG Slam Ball',
      values: {
        colorway: 'athletic_cobalt',
        accentColor: '',
        ballDiameter: 0.28,
        hasGripHandles: false,
        hasStorageCradle: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Heavy 20KG Power Ball',
      values: {
        colorway: 'crimson_slam',
        accentColor: '',
        ballDiameter: 0.44,
        hasGripHandles: true,
        hasStorageCradle: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Smart Sensor Night Gym',
      values: {
        colorway: 'pro_obsidian',
        accentColor: '#00E5FF',
        ballDiameter: 0.38,
        hasGripHandles: true,
        hasStorageCradle: false,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Classic Cradled Wall Ball',
      values: {
        colorway: 'athletic_cobalt',
        accentColor: '#FF9E2C',
        ballDiameter: 0.34,
        hasGripHandles: false,
        hasStorageCradle: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'hex_rubber_dumbbell',
    'cast_iron_kettlebell',
    'adjustable_weight_bench',
    'gym_medicine_ball_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeCurvedPatch, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pro_obsidian', 'athletic_cobalt', 'crimson_slam'], 'pro_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ballDiameter = clamp(options.ballDiameter, 0.28, 0.44, 0.36);
  const hasGripHandles = options.hasGripHandles !== undefined ? Boolean(options.hasGripHandles) : true;
  const hasStorageCradle = options.hasStorageCradle !== undefined ? Boolean(options.hasStorageCradle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, ballDiameter, hasGripHandles, hasStorageCradle, nightMode, scale: scaleVal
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
    pro_obsidian:    { body: '#2E333B', grip: '#454D59', stripe: '#FF9E2C', steel: '#7D8794', brass: '#D4A24C', led: '#00E5FF' },
    athletic_cobalt: { body: '#254D8F', grip: '#2C3542', stripe: '#F4C430', steel: '#A8B5C4', brass: '#D4A24C', led: '#00E5FF' },
    crimson_slam:    { body: '#A82E3D', grip: '#2B3038', stripe: '#FFF6E5', steel: '#6C7582', brass: '#E0AC48', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.pro_obsidian;
  const stripeHex = resolveHex(accentColor, pal.stripe);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rBall = (ballDiameter * 0.5) * S;
  const cradleH = 0.064 * S;
  const rCradleIn = rBall * 0.59;
  const rCradleOut = rBall * 0.75;
  const ballCenterY = hasStorageCradle ? (cradleH + rBall * 0.80) : (rBall * 0.96);
  const rBoss = rBall * 0.34;
  const rPoleCap = rBall * 0.25;
  const rHandleTube = 0.017 * S;
  const weightKg = Math.round(6 + ((ballDiameter - 0.28) / 0.16) * 14);

  const L = strictLayout({
    S, rBall, cradleH, rCradleIn, rCradleOut, ballCenterY,
    rBoss, rPoleCap, rHandleTube, weightKg
  });

  const matRubber = makeMat('mat_medball_rubber', 'primary_surface', {
    color: pal.body, roughness: 0.86, metalness: 0.02,
    microKind: 'rubber', weathering: roleProfile.weatheringPreset
  });
  const matGrip = makeMat('mat_medball_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.74, metalness: 0.04,
    microKind: 'knurled_grip', weathering: 'subtle'
  });
  const matStripe = makeMat('mat_medball_stripe', 'cloth_accent', {
    color: stripeHex, roughness: 0.44, metalness: 0.06
  });
  const matSteel = makeMat('mat_medball_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
    microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_medball_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLed = makeMat('mat_medball_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pro_obsidian;
    const sHex = rHex(applied.accentColor, p.stripe);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_medball_rubber) matByName.mat_medball_rubber.color.set(p.body);
    if (matByName.mat_medball_grip) matByName.mat_medball_grip.color.set(p.grip);
    if (matByName.mat_medball_stripe) matByName.mat_medball_stripe.color.set(sHex);
    if (matByName.mat_medball_steel) matByName.mat_medball_steel.color.set(p.steel);
    if (matByName.mat_medball_brass) matByName.mat_medball_brass.color.set(p.brass);
    if (matByName.mat_medball_led) {
      matByName.mat_medball_led.color.set(lHex);
      setDayEmissive(matByName.mat_medball_led, lHex, 0.18);
      setNightEmissive(matByName.mat_medball_led, lHex, 1.45);
    }
  });

  // 1. Primary Massing: Weighted Rubber Core with subtly flattened heavy-load bottom pole
  const corePts = [[0, -L.rBall * 0.96]];
  const latSteps = 18;
  for (let i = 1; i < latSteps; i++) {
    const theta = (i / latSteps) * Math.PI;
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);
    const squashY = cosT > 0.85 ? 0.96 : 1.0;
    corePts.push([L.rBall * sinT, -L.rBall * cosT * squashY]);
  }
  corePts.push([0, L.rBall * 0.99]);
  const coreGeo = makeLatheProfile(corePts, 28);
  const coreMesh = markNamedPart(makeMesh('medball_core', coreGeo, matRubber));
  coreMesh.position.set(0, L.ballCenterY, 0);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  // 2. Sculpted Molded Seam Ribs & Contrast Accent Bands
  const makeCirclePoints = (radius, segs, axis) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      if (axis === 'y') pts.push([Math.cos(a) * radius, 0, Math.sin(a) * radius]);
      else if (axis === 'x') pts.push([0, Math.sin(a) * radius, Math.cos(a) * radius]);
      else pts.push([Math.cos(a) * radius, Math.sin(a) * radius, 0]);
    }
    return pts;
  };

  const seamEqGeo = makeTaperedTube(makeCirclePoints(L.rBall * 1.004, 32, 'y'), 0.0085 * S, 36, 8, { closed: true, profile: 'd_trim' });
  const seamEq = markNamedPart(makeMesh('medball_seam_equator', seamEqGeo, matGrip));
  seamEq.position.set(0, L.ballCenterY, 0);
  animGroup.add(seamEq);
  seamEqGeo.dispose();

  const seamMerXGeo = makeTaperedTube(makeCirclePoints(L.rBall * 1.003, 32, 'x'), 0.0075 * S, 36, 8, { closed: true, profile: 'd_trim' });
  const seamMerX = makeMesh('medball_seam_meridian_x', seamMerXGeo, matGrip);
  seamMerX.position.set(0, L.ballCenterY, 0);
  animGroup.add(seamMerX);
  seamMerXGeo.dispose();

  const seamMerZGeo = makeTaperedTube(makeCirclePoints(L.rBall * 1.003, 32, 'z'), 0.0075 * S, 36, 8, { closed: true, profile: 'd_trim' });
  const seamMerZ = makeMesh('medball_seam_meridian_z', seamMerZGeo, matGrip);
  seamMerZ.position.set(0, L.ballCenterY, 0);
  animGroup.add(seamMerZ);
  seamMerZGeo.dispose();

  // Upper & lower color-coded weight classification stripe rings
  for (const [bTag, elDeg] of [['upper', 48], ['lower', -48]]) {
    const elRad = (elDeg * Math.PI) / 180;
    const rRing = L.rBall * Math.cos(elRad) * 1.005;
    const yRing = L.ballCenterY + L.rBall * Math.sin(elRad);
    const bandGeo = makeTaperedTube(makeCirclePoints(rRing, 28, 'y'), 0.007 * S, 32, 8, { closed: true, profile: 'strap' });
    const bandMesh = markNamedPart(makeMesh(`medball_band_${bTag}`, bandGeo, matStripe));
    bandMesh.position.set(0, yRing, 0);
    animGroup.add(bandMesh);
    bandGeo.dispose();
  }

  // 3. Eight Contoured Knurled Rubber Tread Grip Pads (4 upper quadrants, 4 lower quadrants)
  const padW = L.rBall * 0.44;
  const padH = L.rBall * 0.30;
  const padGeo = makeCurvedPatch(padW, padH, 0.011 * S, 1.0 / (L.rBall * 1.12), 1.0 / (L.rBall * 1.12), { segX: 6, segY: 5, oval: 0.72 });
  const quadAzimuths = [45, 135, 225, 315];
  let padIdx = 0;
  for (const elDeg of [26, -26]) {
    const elRad = (elDeg * Math.PI) / 180;
    for (const azDeg of quadAzimuths) {
      padIdx += 1;
      const azRad = (azDeg * Math.PI) / 180;
      const rSurf = L.rBall * 0.996;
      const px = rSurf * Math.cos(elRad) * Math.sin(azRad);
      const py = L.ballCenterY + rSurf * Math.sin(elRad);
      const pz = rSurf * Math.cos(elRad) * Math.cos(azRad);
      const pad = makeMesh(`medball_grip_pad_${padIdx}`, padGeo, matGrip);
      pad.position.set(px, py, pz);
      pad.rotation.order = 'YXZ';
      pad.rotation.set(-elRad, azRad, 0);
      animGroup.add(pad);
    }
  }
  padGeo.dispose();

  // 4. Molded Top & Bottom Pole Caps + Inflation Valve Hardware
  const poleCapGeo = makeLatheProfile([
    [0, 0],
    [L.rPoleCap, 0],
    [L.rPoleCap * 0.92, 0.014 * S],
    [0, 0.016 * S]
  ], 18);
  const topCap = markNamedPart(makeMesh('medball_cap_top', poleCapGeo, matGrip));
  topCap.position.set(0, L.ballCenterY + L.rBall * 0.94, 0);
  animGroup.add(topCap);

  const botCap = makeMesh('medball_cap_bot', poleCapGeo, matGrip);
  botCap.rotation.x = Math.PI;
  botCap.position.set(0, L.ballCenterY - L.rBall * 0.92, 0);
  animGroup.add(botCap);
  poleCapGeo.dispose();

  const valveRingGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.020 * S, 0.010 * S], [0.010 * S, 0.012 * S], [0, 0.010 * S]
  ], 12);
  const valveRing = markNamedPart(makeMesh('medball_valve_ring', valveRingGeo, matSteel));
  valveRing.position.set(0, L.ballCenterY + L.rBall * 0.955, -L.rPoleCap * 0.36);
  valveRing.rotation.x = -0.14;
  animGroup.add(valveRing);
  valveRingGeo.dispose();

  const valvePinGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.007 * S, 0.013 * S], [0, 0.014 * S]], 10);
  const valvePin = makeMesh('medball_valve_pin', valvePinGeo, matBrass);
  valvePin.position.set(0, L.ballCenterY + L.rBall * 0.958, -L.rPoleCap * 0.36);
  valvePin.rotation.x = -0.14;
  animGroup.add(valvePin);
  valvePinGeo.dispose();

  // Smart Impact-Sensor LED Bezel & Glowing Ring on Upper Front Pole
  const sensorBezelGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.025 * S, 0.011 * S], [0, 0.012 * S]
  ], 14);
  const sensorBezel = markNamedPart(makeMesh('medball_sensor_bezel', sensorBezelGeo, matSteel));
  sensorBezel.position.set(0, L.ballCenterY + L.rBall * 0.945, L.rPoleCap * 0.42);
  sensorBezel.rotation.x = 0.16;
  animGroup.add(sensorBezel);
  sensorBezelGeo.dispose();

  const sensorLedGeo = makeLatheProfile([
    [0, 0], [0.017 * S, 0], [0.015 * S, 0.007 * S], [0, 0.008 * S]
  ], 14);
  const sensorLed = markNamedPart(makeMesh('medball_sensor_led', sensorLedGeo, matLed, false));
  sensorLed.position.set(0, L.ballCenterY + L.rBall * 0.954, L.rPoleCap * 0.435);
  sensorLed.rotation.x = 0.16;
  animGroup.add(sensorLed);
  sensorLedGeo.dispose();

  // 5. Front & Back Molded Weight Medallion Bosses + Circular Canvas Decals
  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBoss, 0],
    [L.rBoss * 0.96, 0.018 * S],
    [L.rBoss * 0.88, 0.024 * S],
    [0, 0.024 * S]
  ], 20));
  const bossFront = markNamedPart(makeMesh('medball_boss_front', bossGeo, matGrip));
  bossFront.rotation.x = Math.PI * 0.5;
  bossFront.position.set(0, L.ballCenterY, L.rBall * 0.92);
  animGroup.add(bossFront);

  const bossBack = markNamedPart(makeMesh('medball_boss_back', bossGeo, matGrip));
  bossBack.rotation.x = -Math.PI * 0.5;
  bossBack.position.set(0, L.ballCenterY, -L.rBall * 0.92);
  animGroup.add(bossBack);
  bossGeo.dispose();

  const decalWeightMat = makeCanvasDecal('mat_medball_weight_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.47;
    ctx2d.fillStyle = '#1E232A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = stripeHex;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 12, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#5B6573';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 28, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 92px sans-serif';
    ctx2d.fillText(`${L.weightKg}`, cx, cy - 16, w * 0.68);

    ctx2d.fillStyle = stripeHex;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('KG · PRO', cx, cy + 54, w * 0.64);
  }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.14 });

  mountSurfaceDecal('medball_weight_badge_front', bossFront, decalWeightMat, [L.rBoss * 1.66, L.rBoss * 1.66], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const decalBackMat = makeCanvasDecal('mat_medball_back_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.47;
    ctx2d.fillStyle = '#20262E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#8B96A5';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 14, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = stripeHex;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 56, cy - 22);
    ctx2d.lineTo(cx + 56, cy - 22);
    ctx2d.lineTo(cx + 42, cy - 6);
    ctx2d.lineTo(cx - 42, cy - 6);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 32px sans-serif';
    ctx2d.fillText('MAX GRIP', cx, cy + 20, w * 0.66);

    ctx2d.fillStyle = '#9BA6B5';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('HEAVY CORE', cx, cy + 56, w * 0.64);
  }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.12 });

  mountSurfaceDecal('medball_weight_badge_back', bossBack, decalBackMat, [L.rBoss * 1.66, L.rBoss * 1.66], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Structure Knob 1: Dual Sculpted Side Grip Handles vs Flush Side Medallions
  if (hasGripHandles) {
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.032 * S, 0], [0.028 * S, 0.022 * S], [0.020 * S, 0.028 * S], [0, 0.028 * S]
    ], 14));
    const boltGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.007 * S, 0.008 * S], [0, 0.009 * S]], 8);

    for (const sgn of [-1, 1]) {
      const side = sgn > 0 ? 'l' : 'r';
      const ySpan = L.rBall * 0.36;
      const xIn = sgn * (L.rBall * 0.84);
      const xMid = sgn * (L.rBall + 0.044 * S);
      const handlePts = [
        [xIn, L.ballCenterY - ySpan, 0],
        [sgn * (L.rBall + 0.026 * S), L.ballCenterY - ySpan * 0.84, 0],
        [xMid, L.ballCenterY - ySpan * 0.36, 0],
        [xMid, L.ballCenterY + ySpan * 0.36, 0],
        [sgn * (L.rBall + 0.026 * S), L.ballCenterY + ySpan * 0.84, 0],
        [xIn, L.ballCenterY + ySpan, 0]
      ];
      const handleGeo = makeTaperedTube(handlePts, L.rHandleTube, 20, 10, { profile: 'round', capEnds: true });
      const handleMesh = markNamedPart(makeMesh(`medball_handle_${side}`, handleGeo, matSteel));
      animGroup.add(handleMesh);
      handleGeo.dispose();

      const sleevePts = [
        [xMid, L.ballCenterY - ySpan * 0.42, 0],
        [xMid, L.ballCenterY, 0],
        [xMid, L.ballCenterY + ySpan * 0.42, 0]
      ];
      const sleeveGeo = makeTaperedTube(sleevePts, [L.rHandleTube * 1.24, L.rHandleTube * 1.32, L.rHandleTube * 1.24], 12, 12, { profile: 'round', capEnds: true });
      const sleeveMesh = markNamedPart(makeMesh(`medball_handle_grip_${side}`, sleeveGeo, matGrip));
      animGroup.add(sleeveMesh);
      sleeveGeo.dispose();

      for (const [endTag, sy] of [['top', 1], ['bot', -1]]) {
        const cy = L.ballCenterY + sy * ySpan;
        const cx = sgn * Math.sqrt(Math.max(0.001, L.rBall * L.rBall - ySpan * ySpan)) * 0.94;
        const collar = makeMesh(`medball_handle_collar_${side}_${endTag}`, collarGeo, matSteel);
        collar.position.set(cx, cy, 0);
        collar.rotation.z = -sgn * (Math.PI * 0.5 - sy * 0.36);
        animGroup.add(collar);

        const bolt = makeMesh(`medball_handle_bolt_${side}_${endTag}`, boltGeo, matBrass);
        bolt.position.set(cx + sgn * 0.018 * S, cy + sy * 0.006 * S, 0.018 * S);
        bolt.rotation.x = Math.PI * 0.5;
        animGroup.add(bolt);
      }
    }
    collarGeo.dispose();
    boltGeo.dispose();
  } else {
    const sideCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rBall * 0.24, 0], [L.rBall * 0.22, 0.014 * S], [L.rBall * 0.16, 0.018 * S], [0, 0.018 * S]
    ], 16));
    for (const sgn of [-1, 1]) {
      const sideCap = markNamedPart(makeMesh(`medball_side_cap_${sgn > 0 ? 'l' : 'r'}`, sideCapGeo, matStripe));
      sideCap.rotation.z = -sgn * Math.PI * 0.5;
      sideCap.position.set(sgn * L.rBall * 0.94, L.ballCenterY, 0);
      animGroup.add(sideCap);
    }
    sideCapGeo.dispose();
  }

  // 7. Structure Knob 2: Heavy-Duty Chamfered Steel & Rubber Floor Storage Cradle
  if (hasStorageCradle) {
    const cradleRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rCradleIn, 0.012 * S],
      [L.rCradleOut, 0.012 * S],
      [L.rCradleOut, L.cradleH - 0.010 * S],
      [L.rCradleOut - 0.012 * S, L.cradleH],
      [L.rCradleIn + 0.010 * S, L.cradleH],
      [L.rCradleIn, L.cradleH - 0.014 * S],
      [L.rCradleIn, 0.012 * S]
    ], 28));
    const cradleRing = markNamedPart(makeMesh('medball_cradle_ring', cradleRingGeo, matSteel));
    animGroup.add(cradleRing);
    cradleRingGeo.dispose();

    const lipPts = makeCirclePoints((L.rCradleIn + L.rCradleOut) * 0.5, 28, 'y');
    const cradleLipGeo = makeTaperedTube(lipPts, 0.008 * S, 32, 8, { closed: true, profile: 'd_trim' });
    const cradleLip = makeMesh('medball_cradle_lip', cradleLipGeo, matGrip);
    cradleLip.position.set(0, L.cradleH + 0.002 * S, 0);
    animGroup.add(cradleLip);
    cradleLipGeo.dispose();

    const footGeo = makeRoundedBox(0.052 * S, 0.018 * S, 0.044 * S, 0.006 * S, 2, 2.4);
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.cradleH * 0.72, 0.036 * S, 0.005 * S, 1, 2.6));
    const rFootOrbit = (L.rCradleIn + L.rCradleOut) * 0.5;
    for (let i = 0; i < 4; i++) {
      const ang = ((45 + i * 90) * Math.PI) / 180;
      const fx = Math.sin(ang) * rFootOrbit;
      const fz = Math.cos(ang) * rFootOrbit;
      const foot = makeMesh(`medball_cradle_foot_${i + 1}`, footGeo, matGrip);
      foot.position.set(fx, 0.009 * S, fz);
      foot.rotation.y = ang;
      animGroup.add(foot);

      const gx = Math.sin(ang) * (L.rCradleOut + 0.004 * S);
      const gz = Math.cos(ang) * (L.rCradleOut + 0.004 * S);
      const gusset = makeMesh(`medball_cradle_gusset_${i + 1}`, gussetGeo, matSteel);
      gusset.position.set(gx, L.cradleH * 0.48, gz);
      gusset.rotation.y = ang;
      animGroup.add(gusset);
    }
    footGeo.dispose();
    gussetGeo.dispose();

    const frontPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.036 * S, 0.014 * S, 0.004 * S, 1, 2.6));
    const frontPlate = markNamedPart(makeMesh('medball_cradle_plate', frontPlateGeo, matStripe));
    frontPlate.position.set(0, L.cradleH * 0.52, L.rCradleOut + 0.005 * S);
    animGroup.add(frontPlate);
    frontPlateGeo.dispose();

    const rivetGeo = makeLatheProfile([[0, 0], [0.0055 * S, 0], [0.005 * S, 0.006 * S], [0, 0.007 * S]], 8);
    for (const sgn of [-1, 1]) {
      const rv = makeMesh(`medball_cradle_rivet_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      rv.position.set(sgn * 0.036 * S, L.cradleH * 0.52, L.rCradleOut + 0.011 * S);
      rv.rotation.x = Math.PI * 0.5;
      animGroup.add(rv);
    }
    rivetGeo.dispose();
  }

  // 8. Standard Hardware Sockets & Analytical Physics Colliders
  addSocket('top_stack', animGroup, [0, L.ballCenterY + L.rBall, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rBall + 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(coreMesh, {
    name: 'col_medball_sphere',
    type: 'sphere',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hasStorageCradle) {
    addAutoCollider(animGroup, {
      name: 'col_medball_cradle_bounds',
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