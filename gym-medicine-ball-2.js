// Asset: gym_medicine_ball | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Sculpted pro-grade rubber medicine ball with optional dual D-grip handles, floor cradle, weight decals & smart LED sensor.
export const meta = {
  id: 'gym_medicine_ball',
  name: 'Gym Medicine Ball',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'gym_equipment', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'medicine_ball', 'training', 'rubber', 'equipment', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the medicine ball for stacking small fitness accessories or towels',
    grip: 'Center grip anchor for carrying or throwing interactions'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pro_crimson',
      options: ['pro_crimson', 'volt_obsidian', 'cobalt_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ballDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.24,
      max: 0.44,
      step: 0.02
    },
    hasGripHandles: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFloorCradle: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro Crimson Dual-Grip',
      values: {
        colorway: 'pro_crimson',
        accentColor: '',
        ballDiameter: 0.34,
        hasGripHandles: true,
        hasFloorCradle: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Slam Ball',
      values: {
        colorway: 'cobalt_iron',
        accentColor: '',
        ballDiameter: 0.24,
        hasGripHandles: false,
        hasFloorCradle: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Heavy Volt Training Ball',
      values: {
        colorway: 'volt_obsidian',
        accentColor: '',
        ballDiameter: 0.44,
        hasGripHandles: true,
        hasFloorCradle: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Smart Night Gym Ball',
      values: {
        colorway: 'volt_obsidian',
        accentColor: '#00E5FF',
        ballDiameter: 0.36,
        hasGripHandles: true,
        hasFloorCradle: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Cradled Wall Ball',
      values: {
        colorway: 'pro_crimson',
        accentColor: '#FF9E2C',
        ballDiameter: 0.38,
        hasGripHandles: false,
        hasFloorCradle: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'gym_kettlebell_rack',
    'gym_adjustable_bench',
    'gym_dumbbell_set',
    'gym_plyometric_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pro_crimson', 'volt_obsidian', 'cobalt_iron'], 'pro_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ballDiameter = clamp(options.ballDiameter, 0.24, 0.44, 0.34);
  const hasGripHandles = options.hasGripHandles !== undefined ? Boolean(options.hasGripHandles) : true;
  const hasFloorCradle = options.hasFloorCradle !== undefined ? Boolean(options.hasFloorCradle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    ballDiameter,
    hasGripHandles,
    hasFloorCradle,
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
    pro_crimson: {
      rubber: '#2B3038',
      panel: '#C93B4B',
      seam: '#1D2127',
      steel: '#A8B5C4',
      hardware: '#D4A24C',
      led: '#FF5252',
      badgeBg: '#1D2127',
      badgeRing: '#E04858'
    },
    volt_obsidian: {
      rubber: '#252930',
      panel: '#B8D936',
      seam: '#181B20',
      steel: '#5A6370',
      hardware: '#C5D1DE',
      led: '#00E5FF',
      badgeBg: '#181B20',
      badgeRing: '#B8D936'
    },
    cobalt_iron: {
      rubber: '#2E3540',
      panel: '#2F6FD6',
      seam: '#1D232B',
      steel: '#B8C4D0',
      hardware: '#E0A84B',
      led: '#FF9E2C',
      badgeBg: '#1C2430',
      badgeRing: '#4A8CF0'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.pro_crimson;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rBall = (ballDiameter * 0.5) * S;
  const cradleH = Math.max(0.068 * S, rBall * 0.34);
  const rCradleInner = rBall * 0.62;
  const rCradleOuter = rCradleInner + 0.036 * S;
  const ballCenterY = hasFloorCradle ? (cradleH + rBall * 0.72) : (rBall * 0.96);
  const rBadge = rBall * 0.36;
  const rValveBoss = rBall * 0.16;
  const rSensor = rBall * 0.22;
  const handleOut = 0.056 * S;
  const handleSpan = rBall * 0.42;
  const weightKg = Math.max(4, Math.round((ballDiameter - 0.20) * 50));

  const L = strictLayout({
    S,
    rBall,
    cradleH,
    rCradleInner,
    rCradleOuter,
    ballCenterY,
    rBadge,
    rValveBoss,
    rSensor,
    handleOut,
    handleSpan,
    weightKg
  });

  const matRubber = makeMat('mat_ball_rubber', 'primary_surface', {
    color: pal.rubber,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'rubber',
    weathering: roleProfile.weatheringPreset
  });
  const matPanel = makeMat('mat_ball_panel', 'secondary_trim', {
    color: pal.panel,
    roughness: 0.76,
    metalness: 0.02,
    microKind: 'knurled_grip'
  });
  const matSeam = makeMat('mat_ball_seam', 'cloth_accent', {
    color: pal.seam,
    roughness: 0.64,
    metalness: 0.04,
    microKind: 'leather'
  });
  const matSteel = makeMat('mat_ball_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matHardware = makeMat('mat_ball_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matLed = makeMat('mat_ball_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pro_crimson;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_ball_rubber) matByName.mat_ball_rubber.color.set(p.rubber);
    if (matByName.mat_ball_panel) matByName.mat_ball_panel.color.set(p.panel);
    if (matByName.mat_ball_seam) matByName.mat_ball_seam.color.set(p.seam);
    if (matByName.mat_ball_steel) matByName.mat_ball_steel.color.set(p.steel);
    if (matByName.mat_ball_hardware) matByName.mat_ball_hardware.color.set(p.hardware);
    if (matByName.mat_ball_led) {
      matByName.mat_ball_led.color.set(gHex);
      setDayEmissive(matByName.mat_ball_led, gHex, 0.18);
      setNightEmissive(matByName.mat_ball_led, gHex, 1.45);
    }
  });

  const ballLathePts = [];
  const latheSteps = lodSeg(18, 12);
  for (let i = 0; i <= latheSteps; i++) {
    const u = i / latheSteps;
    const phi = -Math.PI * 0.5 + u * Math.PI;
    const rad = i === 0 || i === latheSteps ? 0 : Math.cos(phi) * L.rBall;
    let y = Math.sin(phi) * L.rBall;
    if (!hasFloorCradle && y < -L.rBall * 0.94) {
      y = -L.rBall * 0.94;
    }
    ballLathePts.push([rad, y]);
  }
  const ballGeo = makeLatheProfile(ballLathePts, lodSeg(24, 16));
  const ballCore = markNamedPart(makeMesh('ball_core', ballGeo, matRubber));
  ballCore.position.set(0, L.ballCenterY, 0);
  animGroup.add(ballCore);
  ballGeo.dispose();

  const eqPts = [];
  const loopSegs = lodSeg(24, 16);
  for (let i = 0; i < loopSegs; i++) {
    const a = (i / loopSegs) * Math.PI * 2;
    eqPts.push([Math.cos(a) * (L.rBall + 0.005 * S), 0, Math.sin(a) * (L.rBall + 0.005 * S)]);
  }
  const eqGeo = makeTaperedTube(eqPts, 0.011 * S, lodSeg(28, 18), 8, {
    closed: true,
    profile: 'strap',
    aspect: 0.42,
    normalHint: [0, 1, 0]
  });
  const eqBand = markNamedPart(makeMesh('ball_equator_band', eqGeo, matPanel));
  eqBand.position.set(0, L.ballCenterY, 0);
  animGroup.add(eqBand);
  eqGeo.dispose();

  const seamXyPts = [];
  const seamYzPts = [];
  for (let i = 0; i < loopSegs; i++) {
    const a = (i / loopSegs) * Math.PI * 2;
    seamXyPts.push([Math.cos(a) * (L.rBall + 0.001 * S), Math.sin(a) * (L.rBall + 0.001 * S), 0]);
    seamYzPts.push([0, Math.sin(a) * (L.rBall + 0.001 * S), Math.cos(a) * (L.rBall + 0.001 * S)]);
  }
  const seamXyGeo = makeTaperedTube(seamXyPts, 0.006 * S, lodSeg(28, 18), 6, {
    closed: true,
    profile: 'round',
    normalHint: [0, 0, 1]
  });
  const seamYzGeo = makeTaperedTube(seamYzPts, 0.006 * S, lodSeg(28, 18), 6, {
    closed: true,
    profile: 'round',
    normalHint: [1, 0, 0]
  });
  const seamXy = makeMesh('ball_meridian_xy', seamXyGeo, matSeam);
  seamXy.position.set(0, L.ballCenterY, 0);
  const seamYz = makeMesh('ball_meridian_yz', seamYzGeo, matSeam);
  seamYz.position.set(0, L.ballCenterY, 0);
  animGroup.add(seamXy, seamYz);
  seamXyGeo.dispose();
  seamYzGeo.dispose();

  const ribGeo = makeRoundedBox(0.016 * S, 0.008 * S, L.rBall * 0.48, 0.004 * S, 1, 2.4);
  for (let q = 0; q < 4; q++) {
    const az = (Math.PI * 0.25) + q * (Math.PI * 0.5);
    const upEl = 0.62;
    const upDist = L.rBall - 0.001 * S;
    const upRib = makeMesh(`ball_upper_rib_${q + 1}`, ribGeo, matPanel);
    upRib.position.set(
      Math.sin(az) * Math.cos(upEl) * upDist,
      L.ballCenterY + Math.sin(upEl) * upDist,
      Math.cos(az) * Math.cos(upEl) * upDist
    );
    upRib.lookAt(0, L.ballCenterY, 0);
    animGroup.add(upRib);

    const lowEl = -0.58;
    const lowRib = makeMesh(`ball_lower_rib_${q + 1}`, ribGeo, matPanel);
    lowRib.position.set(
      Math.sin(az) * Math.cos(lowEl) * upDist,
      L.ballCenterY + Math.sin(lowEl) * upDist,
      Math.cos(az) * Math.cos(lowEl) * upDist
    );
    lowRib.lookAt(0, L.ballCenterY, 0);
    animGroup.add(lowRib);
  }
  ribGeo.dispose();

  const badgeBossGeo = makeLatheProfile([
    [0, 0],
    [L.rBadge * 1.06, 0],
    [L.rBadge * 1.04, 0.014 * S],
    [L.rBadge * 0.96, 0.020 * S],
    [0, 0.020 * S]
  ], lodSeg(20, 14));
  const frontBadgeBoss = markNamedPart(makeMesh('ball_front_badge_boss', badgeBossGeo, matSeam));
  frontBadgeBoss.rotation.x = Math.PI * 0.5;
  frontBadgeBoss.position.set(0, L.ballCenterY, L.rBall - 0.013 * S);
  animGroup.add(frontBadgeBoss);

  const matWeightDecal = makeCanvasDecal('mat_ball_weight_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.badgeRing;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 76px sans-serif';
    ctx2d.fillText(`${L.weightKg}`, w * 0.5, h * 0.44, w * 0.62);
    ctx2d.fillStyle = pal.badgeRing;
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('KG PRO', w * 0.5, h * 0.70, w * 0.58);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.38, metalness: 0.08 });
  mountSurfaceDecal('ball_weight_decal', frontBadgeBoss, matWeightDecal, [L.rBadge * 1.70, L.rBadge * 1.70], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const rearBoss = markNamedPart(makeMesh('ball_rear_spec_boss', badgeBossGeo, matSeam));
  rearBoss.rotation.x = -Math.PI * 0.5;
  rearBoss.position.set(0, L.ballCenterY + L.rBall * 0.14, -(L.rBall - 0.014 * S));
  animGroup.add(rearBoss);
  badgeBossGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_ball_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8FA0B3';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('HEAVY GRIP', w * 0.5, h * 0.36, w * 0.68);
    ctx2d.fillStyle = pal.badgeRing;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('4-6 PSI MAX', w * 0.5, h * 0.56, w * 0.66);
    ctx2d.fillStyle = '#9BA8B7';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('OPENPOLY GYM', w * 0.5, h * 0.73, w * 0.66);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.44, metalness: 0.06 });
  mountSurfaceDecal('ball_rear_spec_decal', rearBoss, matRearDecal, [L.rBadge * 1.66, L.rBadge * 1.66], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const valveHousingGeo = makeLatheProfile([
    [0, 0],
    [L.rValveBoss, 0],
    [L.rValveBoss * 0.88, 0.012 * S],
    [0, 0.012 * S]
  ], 14);
  const valveHousing = makeMesh('ball_valve_housing', valveHousingGeo, matSeam);
  valveHousing.rotation.x = -Math.PI * 0.5;
  valveHousing.position.set(0, L.ballCenterY - L.rBall * 0.44, -(L.rBall * 0.88));
  const valveBrassGeo = makeLatheProfile([
    [0, 0],
    [L.rValveBoss * 0.46, 0],
    [L.rValveBoss * 0.46, 0.015 * S],
    [0, 0.015 * S]
  ], 12);
  const valveBrass = makeMesh('ball_valve_brass', valveBrassGeo, matHardware);
  valveBrass.rotation.x = -Math.PI * 0.5;
  valveBrass.position.set(0, L.ballCenterY - L.rBall * 0.44, -(L.rBall * 0.885));
  const valvePlugGeo = new THREE.CylinderGeometry(L.rValveBoss * 0.22, L.rValveBoss * 0.22, 0.008 * S, 8);
  const valvePlug = makeMesh('ball_valve_plug', valvePlugGeo, matRubber);
  valvePlug.rotation.x = -Math.PI * 0.5;
  valvePlug.position.set(0, L.ballCenterY - L.rBall * 0.44, -(L.rBall * 0.896));
  animGroup.add(valveHousing, valveBrass, valvePlug);
  valveHousingGeo.dispose();
  valveBrassGeo.dispose();
  valvePlugGeo.dispose();

  const topBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rSensor * 1.15, 0],
    [L.rSensor * 1.05, 0.014 * S],
    [L.rSensor * 0.82, 0.016 * S],
    [0, 0.016 * S]
  ], lodSeg(20, 14));
  const topBezel = markNamedPart(makeMesh('ball_top_bezel', topBezelGeo, matSteel));
  topBezel.position.set(0, L.ballCenterY + L.rBall - 0.010 * S, 0);
  const topCapGeo = makeLatheProfile([
    [0, 0],
    [L.rSensor * 0.68, 0],
    [L.rSensor * 0.64, 0.010 * S],
    [0, 0.012 * S]
  ], lodSeg(16, 12));
  const topCap = makeMesh('ball_top_sensor_cap', topCapGeo, matSeam);
  topCap.position.set(0, L.ballCenterY + L.rBall - 0.001 * S, 0);
  const ledRingGeo = new THREE.TorusGeometry(L.rSensor * 0.78, 0.0055 * S, 8, 20);
  const topLedRing = markNamedPart(makeMesh('ball_top_led_ring', ledRingGeo, matLed, false));
  topLedRing.rotation.x = Math.PI * 0.5;
  topLedRing.position.set(0, L.ballCenterY + L.rBall + 0.006 * S, 0);
  animGroup.add(topBezel, topCap, topLedRing);
  topBezelGeo.dispose();
  topCapGeo.dispose();
  ledRingGeo.dispose();

  if (hasGripHandles) {
    const flangeGeo = makeLatheProfile([
      [0, 0],
      [0.026 * S, 0],
      [0.022 * S, 0.018 * S],
      [0, 0.018 * S]
    ], 12);
    const boltGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.010 * S, 6);
    const gripSleeveGeo = makeLatheProfile([
      [0, -L.handleSpan * 0.56],
      [0.015 * S, -L.handleSpan * 0.56],
      [0.018 * S, -L.handleSpan * 0.30],
      [0.019 * S, 0],
      [0.018 * S, L.handleSpan * 0.30],
      [0.015 * S, L.handleSpan * 0.56],
      [0, L.handleSpan * 0.56]
    ], 12);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const anchorX = sgn * (L.rBall * 0.88);
      const outerX = sgn * (L.rBall + L.handleOut);

      const handlePts = [
        [anchorX - sgn * 0.015 * S, L.ballCenterY + L.handleSpan, 0],
        [outerX * 0.96, L.ballCenterY + L.handleSpan * 0.82, 0],
        [outerX, L.ballCenterY + L.handleSpan * 0.45, 0],
        [outerX, L.ballCenterY - L.handleSpan * 0.45, 0],
        [outerX * 0.96, L.ballCenterY - L.handleSpan * 0.82, 0],
        [anchorX - sgn * 0.015 * S, L.ballCenterY - L.handleSpan, 0]
      ];
      const barGeo = makeTaperedTube(handlePts, 0.0125 * S, 18, 10, {
        profile: 'round',
        normalHint: [0, 0, 1]
      });
      const barMesh = markNamedPart(makeMesh(`ball_handle_bar_${tag}`, barGeo, matSteel));
      animGroup.add(barMesh);
      barGeo.dispose();

      const sleeveMesh = markNamedPart(makeMesh(`ball_handle_grip_${tag}`, gripSleeveGeo, matPanel));
      sleeveMesh.position.set(outerX, L.ballCenterY, 0);
      animGroup.add(sleeveMesh);

      for (const [fIdx, sy] of [[1, 1], [2, -1]]) {
        const flange = makeMesh(`ball_handle_flange_${tag}_${fIdx}`, flangeGeo, matSteel);
        flange.rotation.z = -sgn * Math.PI * 0.5;
        flange.position.set(anchorX - sgn * 0.008 * S, L.ballCenterY + sy * L.handleSpan, 0);
        animGroup.add(flange);

        const bolt = makeMesh(`ball_handle_bolt_${tag}_${fIdx}`, boltGeo, matHardware);
        bolt.rotation.z = -sgn * Math.PI * 0.5;
        bolt.position.set(anchorX + sgn * 0.008 * S, L.ballCenterY + sy * L.handleSpan, 0.014 * S);
        animGroup.add(bolt);
      }
    }
    flangeGeo.dispose();
    boltGeo.dispose();
    gripSleeveGeo.dispose();
  } else {
    const sidePadGeo = makeLatheProfile([
      [0, 0],
      [L.rBall * 0.34, 0],
      [L.rBall * 0.30, 0.012 * S],
      [0, 0.014 * S]
    ], 16);
    const sideRingGeo = new THREE.TorusGeometry(L.rBall * 0.24, 0.005 * S, 8, 16);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const pad = markNamedPart(makeMesh(`ball_side_pad_${tag}`, sidePadGeo, matPanel));
      pad.rotation.z = -sgn * Math.PI * 0.5;
      pad.position.set(sgn * (L.rBall - 0.010 * S), L.ballCenterY, 0);
      const ring = makeMesh(`ball_side_ring_${tag}`, sideRingGeo, matHardware);
      ring.rotation.y = Math.PI * 0.5;
      ring.position.set(sgn * (L.rBall + 0.003 * S), L.ballCenterY, 0);
      animGroup.add(pad, ring);
    }
    sidePadGeo.dispose();
    sideRingGeo.dispose();
  }

  if (hasFloorCradle) {
    const cradleGroup = [];
    const ringGeo = makeLatheProfile([
      [L.rCradleInner, 0.016 * S],
      [L.rCradleOuter, 0.016 * S],
      [L.rCradleOuter, L.cradleH - 0.008 * S],
      [L.rCradleOuter - 0.008 * S, L.cradleH],
      [L.rCradleInner + 0.008 * S, L.cradleH],
      [L.rCradleInner, L.cradleH - 0.010 * S],
      [L.rCradleInner, 0.016 * S]
    ], lodSeg(24, 16));
    const cradleRing = markNamedPart(makeMesh('cradle_steel_ring', ringGeo, matSteel));
    animGroup.add(cradleRing);
    cradleGroup.push(cradleRing);
    ringGeo.dispose();

    const cushionGeo = new THREE.TorusGeometry(L.rCradleInner + 0.008 * S, 0.010 * S, 8, lodSeg(24, 16));
    const cradleCushion = markNamedPart(makeMesh('cradle_rubber_lip', cushionGeo, matSeam));
    cradleCushion.rotation.x = Math.PI * 0.5;
    cradleCushion.position.set(0, L.cradleH + 0.002 * S, 0);
    animGroup.add(cradleCushion);
    cradleGroup.push(cradleCushion);
    cushionGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.072 * S, 0.008 * S, 2, 2.5));
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [0.036 * S, 0], [0.028 * S, L.cradleH * 0.72], [0, L.cradleH * 0.72]],
      0.014 * S,
      0.003 * S,
      { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const cradleBoltGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.010 * S, 6);

    for (let f = 0; f < 4; f++) {
      const ang = (Math.PI * 0.25) + f * (Math.PI * 0.5);
      const fx = Math.sin(ang) * (L.rCradleOuter + 0.006 * S);
      const fz = Math.cos(ang) * (L.rCradleOuter + 0.006 * S);

      const foot = makeMesh(`cradle_foot_${f + 1}`, footGeo, matSeam);
      foot.position.set(fx, 0.011 * S, fz);
      foot.rotation.y = ang;
      animGroup.add(foot);
      cradleGroup.push(foot);

      const gusset = makeMesh(`cradle_gusset_${f + 1}`, gussetGeo, matSteel);
      gusset.position.set(
        Math.sin(ang) * (L.rCradleOuter - 0.010 * S),
        0.016 * S,
        Math.cos(ang) * (L.rCradleOuter - 0.010 * S)
      );
      gusset.rotation.y = ang - Math.PI * 0.5;
      animGroup.add(gusset);
      cradleGroup.push(gusset);

      const bolt = makeMesh(`cradle_bolt_${f + 1}`, cradleBoltGeo, matHardware);
      bolt.position.set(
        Math.sin(ang) * (L.rCradleOuter + 0.002 * S),
        L.cradleH * 0.56,
        Math.cos(ang) * (L.rCradleOuter + 0.002 * S)
      );
      bolt.rotation.x = Math.PI * 0.5;
      bolt.rotation.z = -ang;
      animGroup.add(bolt);
      cradleGroup.push(bolt);
    }
    footGeo.dispose();
    gussetGeo.dispose();
    cradleBoltGeo.dispose();

    addAutoCollider(cradleGroup, {
      name: 'col_cradle_base',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  } else {
    const padGeo = makeLatheProfile([
      [0, 0],
      [L.rBall * 0.38, 0],
      [L.rBall * 0.34, 0.014 * S],
      [0, 0.014 * S]
    ], 16);
    const bottomPad = markNamedPart(makeMesh('ball_bottom_contact_pad', padGeo, matSeam));
    bottomPad.position.set(0, 0, 0);
    animGroup.add(bottomPad);
    padGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.ballCenterY + L.rBall + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('grip', animGroup, [0, L.ballCenterY, 0], [0, 0, 0], {
    provides: 'prop_small'
  });

  addCollider({
    name: 'col_medicine_ball',
    type: 'sphere',
    parentNode: animGroup,
    center: [0, L.ballCenterY, 0],
    radius: L.rBall + (hasGripHandles ? 0.018 * S : 0.005 * S),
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