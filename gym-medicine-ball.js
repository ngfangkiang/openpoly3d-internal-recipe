// Asset: gym_medicine_ball | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center
// Tactile dual-tone rubber medicine ball with weight medallions, valve hardware, optional cradle & handles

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
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'fitness_equipment', 'weighted_prop', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'medicine_ball', 'training', 'rubber', 'equipment', 'workout'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top pole anchor above inflation valve for small gym props or status markers',
    grip_center: 'Geometric center of the medicine ball for two-handed character lift or rack mounting'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pro_crimson',
      options: ['pro_crimson', 'volt_slate', 'cobalt_gym']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ballDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.24,
      max: 0.38,
      step: 0.02
    },
    hasFloorRing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHandles: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro 10kg Medicine Ball',
      values: { colorway: 'pro_crimson', accentColor: '', ballDiameter: 0.30, hasFloorRing: true, hasHandles: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 4kg Slam Ball',
      values: { colorway: 'cobalt_gym', accentColor: '', ballDiameter: 0.24, hasFloorRing: false, hasHandles: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Dual-Grip 16kg',
      values: { colorway: 'volt_slate', accentColor: '', ballDiameter: 0.38, hasFloorRing: true, hasHandles: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Studio Training Ball',
      values: { colorway: 'volt_slate', accentColor: '#00E5FF', ballDiameter: 0.32, hasFloorRing: true, hasHandles: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Dual-Handle Core Ball',
      values: { colorway: 'cobalt_gym', accentColor: '#FF9E2C', ballDiameter: 0.30, hasFloorRing: false, hasHandles: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gym_kettlebell_set',
    'gym_medicine_ball_rack',
    'gym_adjustable_bench',
    'gym_rubber_dumbbell'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pro_crimson', 'volt_slate', 'cobalt_gym'], 'pro_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ballDiameter = clamp(options.ballDiameter, 0.24, 0.38, 0.30);
  const hasFloorRing = options.hasFloorRing !== undefined ? Boolean(options.hasFloorRing) : true;
  const hasHandles = options.hasHandles !== undefined ? Boolean(options.hasHandles) : false;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, ballDiameter, hasFloorRing, hasHandles, nightMode, scale: S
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
      rubberMain: '#303640',
      rubberGrip: '#232830',
      accentBand: '#C93B4B',
      cradle: '#2A2F38',
      steel: '#B8C4D0',
      brass: '#D4A24C',
      glow: '#FF5A5F',
      badgeBg: '#1D222A'
    },
    volt_slate: {
      rubberMain: '#363E4A',
      rubberGrip: '#252B34',
      accentBand: '#8CD63B',
      cradle: '#2B313B',
      steel: '#C2CDD8',
      brass: '#D4A24C',
      glow: '#00E5FF',
      badgeBg: '#1E242C'
    },
    cobalt_gym: {
      rubberMain: '#2F3947',
      rubberGrip: '#202732',
      accentBand: '#2F6FD6',
      cradle: '#272E3A',
      steel: '#BCC8D4',
      brass: '#D8A64E',
      glow: '#FF9E2C',
      badgeBg: '#1B2330'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.pro_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);
  const accentHex = resolveHex(accentColor, pal.accentBand);
  const weightKg = Math.round(4 + ((ballDiameter - 0.24) / 0.14) * 12);

  const rBall = ballDiameter * 0.5 * S;
  const cradleH = rBall * 0.46;
  const rRingInner = rBall * 0.72;
  const rRingOuter = rBall * 0.96;
  const cradleLipY = cradleH * 0.88;
  const seatDrop = Math.sqrt(Math.max(0.0001, rBall * rBall - rRingInner * rRingInner));
  const ballCenterY = hasFloorRing ? (cradleLipY + seatDrop - 0.006 * S) : rBall;
  const rBadge = rBall * 0.34;
  const badgeDepth = 0.018 * S;
  const rValve = rBall * 0.11;
  const rSeamTube = 0.0085 * S;

  const L = strictLayout({
    S,
    rBall,
    cradleH,
    rRingInner,
    rRingOuter,
    cradleLipY,
    ballCenterY,
    rBadge,
    badgeDepth,
    rValve,
    rSeamTube,
    hasFloorRing,
    hasHandles
  });

  const matRubberMain = makeMat('mat_ball_rubber', 'primary_surface', {
    color: pal.rubberMain,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'rubber',
    weathering: roleProfile.weatheringPreset
  });
  const matRubberGrip = makeMat('mat_ball_grip', 'secondary_trim', {
    color: pal.rubberGrip,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'knurled_grip',
    weathering: roleProfile.weatheringPreset
  });
  const matAccent = makeMat('mat_ball_accent', 'cloth_accent', {
    color: accentHex,
    roughness: 0.46,
    metalness: 0.05,
    microKind: 'rubber'
  });
  const matCradle = makeMat('mat_cradle_rubber', 'secondary_trim', {
    color: pal.cradle,
    roughness: 0.86,
    metalness: 0.03,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_gym_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_gym_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlow = makeMat('mat_gym_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pro_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    const aHex = rHex(applied.accentColor, p.accentBand);
    if (matByName.mat_ball_rubber) matByName.mat_ball_rubber.color.set(p.rubberMain);
    if (matByName.mat_ball_grip) matByName.mat_ball_grip.color.set(p.rubberGrip);
    if (matByName.mat_ball_accent) matByName.mat_ball_accent.color.set(aHex);
    if (matByName.mat_cradle_rubber) matByName.mat_cradle_rubber.color.set(p.cradle);
    if (matByName.mat_gym_steel) matByName.mat_gym_steel.color.set(p.steel);
    if (matByName.mat_gym_brass) matByName.mat_gym_brass.color.set(p.brass);
    if (matByName.mat_gym_glow) {
      matByName.mat_gym_glow.color.set(gHex);
      setDayEmissive(matByName.mat_gym_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_gym_glow, gHex, 1.35);
    }
  });

  // 1. Primary sculpted medicine ball sphere via watertight lathe profile
  const ballProfile = [];
  const latSteps = lodSeg(20, 12);
  for (let i = 0; i <= latSteps; i++) {
    const phi = -Math.PI * 0.5 + (i / latSteps) * Math.PI;
    const rx = i === 0 || i === latSteps ? 0 : Math.cos(phi) * L.rBall;
    const py = Math.sin(phi) * L.rBall;
    ballProfile.push([rx, py]);
  }
  const ballGeo = makeLatheProfile(ballProfile, lodSeg(28, 16));
  const ballCore = markNamedPart(makeMesh('ball_core', ballGeo, matRubberMain));
  ballCore.position.set(0, L.ballCenterY, 0);
  animGroup.add(ballCore);
  ballGeo.dispose();

  // 2. Dual-tone polar accent caps (top & bottom spherical shell caps embedded into core)
  const buildPolarCapGeo = (signY) => {
    const pts = [];
    const capSteps = 7;
    const minElev = 0.86;
    const rOut = L.rBall + 0.0045 * S;
    const rIn = L.rBall - 0.008 * S;
    if (signY > 0) {
      pts.push([Math.cos(minElev) * rIn, Math.sin(minElev) * rIn]);
      for (let i = 0; i <= capSteps; i++) {
        const a = minElev + (i / capSteps) * (Math.PI * 0.5 - minElev);
        pts.push([i === capSteps ? 0 : Math.cos(a) * rOut, Math.sin(a) * rOut]);
      }
      pts.push([0, rIn]);
    } else {
      pts.push([0, -rIn]);
      for (let i = capSteps; i >= 0; i--) {
        const a = minElev + (i / capSteps) * (Math.PI * 0.5 - minElev);
        pts.push([i === capSteps ? 0 : Math.cos(a) * rOut, -Math.sin(a) * rOut]);
      }
      pts.push([Math.cos(minElev) * rIn, -Math.sin(minElev) * rIn]);
    }
    return makeLatheProfile(pts, lodSeg(24, 14));
  };
  const topCapGeo = buildPolarCapGeo(1);
  const botCapGeo = buildPolarCapGeo(-1);
  const topCap = markNamedPart(makeMesh('ball_cap_top', topCapGeo, matAccent));
  topCap.position.set(0, L.ballCenterY, 0);
  const botCap = markNamedPart(makeMesh('ball_cap_bot', botCapGeo, matAccent));
  botCap.position.set(0, L.ballCenterY, 0);
  animGroup.add(topCap, botCap);
  topCapGeo.dispose();
  botCapGeo.dispose();

  // 3. Molded equatorial & meridian rubber seam ribs
  const makeSeamRingPoints = (plane) => {
    const pts = [];
    const segs = 28;
    const rSeam = L.rBall - 0.0015 * S;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const c = Math.cos(a) * rSeam;
      const s = Math.sin(a) * rSeam;
      if (plane === 'xz') pts.push([c, L.ballCenterY, s]);
      else if (plane === 'xy') pts.push([c, L.ballCenterY + s, 0]);
      else pts.push([0, L.ballCenterY + s, c]);
    }
    return pts;
  };
  const seamEqGeo = makeTaperedTube(makeSeamRingPoints('xz'), L.rSeamTube, lodSeg(28, 16), 8, { closed: true, profile: 'round' });
  const seamXyGeo = makeTaperedTube(makeSeamRingPoints('xy'), L.rSeamTube * 0.86, lodSeg(28, 16), 8, { closed: true, profile: 'round' });
  const seamYzGeo = makeTaperedTube(makeSeamRingPoints('yz'), L.rSeamTube * 0.86, lodSeg(28, 16), 8, { closed: true, profile: 'round' });
  const seamEq = markNamedPart(makeMesh('seam_equator', seamEqGeo, matRubberGrip));
  const seamXy = markNamedPart(makeMesh('seam_meridian_xy', seamXyGeo, matRubberGrip));
  const seamYz = markNamedPart(makeMesh('seam_meridian_yz', seamYzGeo, matRubberGrip));
  animGroup.add(seamEq, seamXy, seamYz);
  seamEqGeo.dispose();
  seamXyGeo.dispose();
  seamYzGeo.dispose();

  // 4. Sculpted traction grip ribs in upper & lower quadrants (8 ribs for strong silhouette & tactile rhythm)
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.016 * S, 0.022 * S, 0.006 * S, 2, 2.5));
  for (let rowIdx = 0; rowIdx < 2; rowIdx++) {
    const elev = rowIdx === 0 ? 0.44 : -0.44;
    for (let q = 0; q < 4; q++) {
      const az = (Math.PI * 0.25) + q * (Math.PI * 0.5);
      const rDist = L.rBall - 0.002 * S;
      const rx = Math.cos(elev) * Math.sin(az) * rDist;
      const ry = L.ballCenterY + Math.sin(elev) * rDist;
      const rz = Math.cos(elev) * Math.cos(az) * rDist;
      const rib = makeMesh(`tread_rib_${rowIdx}_${q}`, ribGeo, matRubberGrip);
      rib.position.set(rx, ry, rz);
      rib.lookAt(rx * 2, L.ballCenterY + Math.sin(elev) * rDist * 2, rz * 2);
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  // 5. Side knurled grip medallions on +X and -X
  const sidePadGeo = makeLatheProfile([
    [0, -0.010 * S],
    [L.rBadge * 0.84, -0.010 * S],
    [L.rBadge * 0.86, 0.004 * S],
    [L.rBadge * 0.78, 0.012 * S],
    [0, 0.012 * S]
  ], lodSeg(18, 12));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sidePad = markNamedPart(makeMesh(`side_grip_pad_${tag}`, sidePadGeo, matRubberGrip));
    sidePad.position.set(sgn * (L.rBall - 0.005 * S), L.ballCenterY, 0);
    sidePad.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    animGroup.add(sidePad);
  }
  sidePadGeo.dispose();

  // 6. Front (+Z) & Back (-Z) molded circular weight medallions + glow bezel rings + 512px decals
  const badgeCollarGeo = makeLatheProfile([
    [L.rBadge * 0.88, -0.012 * S],
    [L.rBadge * 1.12, -0.012 * S],
    [L.rBadge * 1.14, 0.005 * S],
    [L.rBadge * 1.04, 0.014 * S],
    [L.rBadge * 0.90, 0.014 * S],
    [L.rBadge * 0.88, -0.012 * S]
  ], lodSeg(24, 14));
  const badgeDiskGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rBadge * 0.94, -0.012 * S],
    [L.rBadge * 0.94, L.badgeDepth * 0.55],
    [L.rBadge * 0.88, L.badgeDepth * 0.72],
    [0, L.badgeDepth * 0.72]
  ], lodSeg(24, 14));
  const badgeGlowGeo = makeLatheProfile([
    [L.rBadge * 0.93, 0.006 * S],
    [L.rBadge * 1.02, 0.006 * S],
    [L.rBadge * 1.02, 0.0145 * S],
    [L.rBadge * 0.93, 0.0145 * S],
    [L.rBadge * 0.93, 0.006 * S]
  ], lodSeg(24, 14));

  const frontBadgeCollar = markNamedPart(makeMesh('grip_collar_front', badgeCollarGeo, matAccent));
  frontBadgeCollar.position.set(0, L.ballCenterY, L.rBall - 0.006 * S);
  frontBadgeCollar.rotation.x = Math.PI * 0.5;
  const frontBadgeDisk = markNamedPart(makeMesh('grip_badge_front', badgeDiskGeo, matRubberGrip));
  frontBadgeDisk.position.set(0, L.ballCenterY, L.rBall - 0.005 * S);
  frontBadgeDisk.rotation.x = Math.PI * 0.5;
  const frontBadgeGlow = makeMesh('badge_glow_front', badgeGlowGeo, matGlow, false);
  frontBadgeGlow.position.set(0, L.ballCenterY, L.rBall - 0.005 * S);
  frontBadgeGlow.rotation.x = Math.PI * 0.5;

  const backBadgeCollar = markNamedPart(makeMesh('grip_collar_back', badgeCollarGeo, matAccent));
  backBadgeCollar.position.set(0, L.ballCenterY, -(L.rBall - 0.006 * S));
  backBadgeCollar.rotation.x = -Math.PI * 0.5;
  const backBadgeDisk = markNamedPart(makeMesh('grip_badge_back', badgeDiskGeo, matRubberGrip));
  backBadgeDisk.position.set(0, L.ballCenterY, -(L.rBall - 0.005 * S));
  backBadgeDisk.rotation.x = -Math.PI * 0.5;
  const backBadgeGlow = makeMesh('badge_glow_back', badgeGlowGeo, matGlow, false);
  backBadgeGlow.position.set(0, L.ballCenterY, -(L.rBall - 0.005 * S));
  backBadgeGlow.rotation.x = -Math.PI * 0.5;

  animGroup.add(
    frontBadgeCollar, frontBadgeDisk, frontBadgeGlow,
    backBadgeCollar, backBadgeDisk, backBadgeGlow
  );
  badgeCollarGeo.dispose();
  badgeDiskGeo.dispose();
  badgeGlowGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_weight_front_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.49, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 18;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D8E2EC';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.37, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#F7FAFC';
    ctx2d.font = 'bold 148px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(`${weightKg}`, cx, cy - 28, w * 0.58);

    ctx2d.fillStyle = accentHex;
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.fillText('KG', cx, cy + 72, w * 0.48);

    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('PRO GRIP', cx, cy + 132, w * 0.52);
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.12 });

  const matBackDecal = makeCanvasDecal('mat_spec_back_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.49, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = accentHex;
    ctx2d.fillRect(cx - 110, cy - 16, 220, 32);

    ctx2d.fillStyle = '#F7FAFC';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GYM PRO', cx, cy - 72, w * 0.62);

    ctx2d.fillStyle = '#1D222A';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('SLAM SAFE', cx, cy, w * 0.50);

    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 32px sans-serif';
    ctx2d.fillText(`${weightKg} KG · 4 PSI`, cx, cy + 74, w * 0.60);
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.12 });

  const decalDiam = L.rBadge * 1.62;
  mountSurfaceDecal('decal_weight_front', frontBadgeDisk, matFrontDecal, [decalDiam, decalDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });
  mountSurfaceDecal('decal_spec_back', backBadgeDisk, matBackDecal, [decalDiam, decalDiam], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 7. Top pole inflation valve assembly (top-down metallic focal hardware)
  const valveHousingGeo = makeLatheProfile([
    [0, -0.010 * S],
    [L.rValve * 1.15, -0.010 * S],
    [L.rValve * 1.15, 0.004 * S],
    [L.rValve * 0.96, 0.009 * S],
    [0, 0.009 * S]
  ], 14);
  const valveCollarGeo = makeLatheProfile([
    [L.rValve * 0.60, 0.005 * S],
    [L.rValve * 0.92, 0.005 * S],
    [L.rValve * 0.88, 0.013 * S],
    [L.rValve * 0.62, 0.013 * S],
    [L.rValve * 0.60, 0.005 * S]
  ], 14);
  const valvePlugGeo = makeLatheProfile([
    [0, 0.004 * S],
    [L.rValve * 0.58, 0.004 * S],
    [L.rValve * 0.54, 0.011 * S],
    [0, 0.011 * S]
  ], 12);
  const valvePinGeo = new THREE.CylinderGeometry(L.rValve * 0.18, L.rValve * 0.18, 0.008 * S, 8);

  const valveY = L.ballCenterY + L.rBall + 0.001 * S;
  const valveHousing = markNamedPart(makeMesh('valve_housing', valveHousingGeo, matRubberGrip));
  valveHousing.position.set(0, valveY, 0);
  const valveCollar = markNamedPart(makeMesh('valve_collar', valveCollarGeo, matSteel));
  valveCollar.position.set(0, valveY, 0);
  const valvePlug = makeMesh('valve_plug', valvePlugGeo, matRubberMain);
  valvePlug.position.set(0, valveY, 0);
  const valvePin = makeMesh('valve_pin', valvePinGeo, matBrass);
  valvePin.position.set(0, valveY + 0.010 * S, 0);
  animGroup.add(valveHousing, valveCollar, valvePlug, valvePin);
  valveHousingGeo.dispose();
  valveCollarGeo.dispose();
  valvePlugGeo.dispose();
  valvePinGeo.dispose();

  // 8. Optional Heavy-Duty Floor Stability Cradle Ring (`hasFloorRing` structure knob)
  let cradleRing = null;
  if (hasFloorRing) {
    const ringGeo = makeLatheProfile([
      [L.rRingInner * 0.94, 0.004 * S],
      [L.rRingOuter, 0.004 * S],
      [L.rRingOuter + 0.008 * S, L.cradleH * 0.25],
      [L.rRingOuter * 0.96, L.cradleH * 0.85],
      [L.rRingInner + 0.018 * S, L.cradleH],
      [L.rRingInner, L.cradleLipY],
      [L.rRingInner * 0.92, L.cradleH * 0.35],
      [L.rRingInner * 0.94, 0.004 * S]
    ], lodSeg(28, 18));
    cradleRing = markNamedPart(makeMesh('cradle_ring', ringGeo, matCradle));
    animGroup.add(cradleRing);
    ringGeo.dispose();

    const trimCollarGeo = makeLatheProfile([
      [L.rRingOuter - 0.004 * S, L.cradleH * 0.34],
      [L.rRingOuter + 0.012 * S, L.cradleH * 0.38],
      [L.rRingOuter + 0.012 * S, L.cradleH * 0.56],
      [L.rRingOuter - 0.004 * S, L.cradleH * 0.60],
      [L.rRingOuter - 0.004 * S, L.cradleH * 0.34]
    ], lodSeg(28, 18));
    const cradleTrim = markNamedPart(makeMesh('cradle_trim_collar', trimCollarGeo, matSteel));
    animGroup.add(cradleTrim);
    trimCollarGeo.dispose();

    const ledRingGeo = makeLatheProfile([
      [L.rRingOuter + 0.003 * S, L.cradleH * 0.62],
      [L.rRingOuter + 0.011 * S, L.cradleH * 0.64],
      [L.rRingOuter + 0.011 * S, L.cradleH * 0.74],
      [L.rRingOuter + 0.003 * S, L.cradleH * 0.76],
      [L.rRingOuter + 0.003 * S, L.cradleH * 0.62]
    ], lodSeg(28, 18));
    const cradleLed = makeMesh('cradle_led_ring', ledRingGeo, matGlow, false);
    animGroup.add(cradleLed);
    ledRingGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.044 * S, 0.007 * S, 2, 2.6));
    const boltGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, 0.010 * S, 6);
    for (let i = 0; i < 4; i++) {
      const ang = Math.PI * 0.25 + i * (Math.PI * 0.5);
      const rFoot = L.rRingOuter - 0.006 * S;
      const fx = Math.cos(ang) * rFoot;
      const fz = Math.sin(ang) * rFoot;
      const foot = makeMesh(`cradle_foot_${i}`, footGeo, matRubberGrip);
      foot.position.set(fx, 0.011 * S, fz);
      foot.rotation.y = -ang;
      const bolt = makeMesh(`cradle_bolt_${i}`, boltGeo, matBrass);
      bolt.position.set(Math.cos(ang) * (L.rRingOuter + 0.008 * S), L.cradleH * 0.47, Math.sin(ang) * (L.rRingOuter + 0.008 * S));
      bolt.rotation.z = Math.PI * 0.5;
      bolt.rotation.y = -ang;
      animGroup.add(foot, bolt);
    }
    footGeo.dispose();
    boltGeo.dispose();
  }

  // 9. Optional Dual Molded Ergonomic Side Handles (`hasHandles` structure knob)
  if (hasHandles) {
    const bossGeo = makeLatheProfile([
      [0, -0.016 * S],
      [0.028 * S, -0.016 * S],
      [0.026 * S, 0.008 * S],
      [0.020 * S, 0.016 * S],
      [0, 0.016 * S]
    ], 12);
    const boltGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.010 * S, 6);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const elSpan = 0.48;
      const rAnchor = L.rBall - 0.012 * S;
      const rArch = L.rBall + 0.056 * S;
      const handlePts = [
        [sgn * Math.cos(elSpan) * rAnchor, L.ballCenterY + Math.sin(elSpan) * rAnchor, 0],
        [sgn * Math.cos(elSpan * 0.82) * (rArch - 0.008 * S), L.ballCenterY + Math.sin(elSpan * 0.82) * (rArch - 0.008 * S), 0],
        [sgn * rArch, L.ballCenterY, 0],
        [sgn * Math.cos(-elSpan * 0.82) * (rArch - 0.008 * S), L.ballCenterY + Math.sin(-elSpan * 0.82) * (rArch - 0.008 * S), 0],
        [sgn * Math.cos(-elSpan) * rAnchor, L.ballCenterY + Math.sin(-elSpan) * rAnchor, 0]
      ];
      const handleGeo = makeTaperedTube(handlePts, [0.015 * S, 0.017 * S, 0.019 * S, 0.017 * S, 0.015 * S], 18, 10, {
        profile: 'round',
        capEnds: true
      });
      const handleMesh = markNamedPart(makeMesh(`handle_loop_${tag}`, handleGeo, matAccent));
      animGroup.add(handleMesh);
      handleGeo.dispose();

      for (const [bTag, el] of [['top', elSpan], ['bot', -elSpan]]) {
        const bx = sgn * Math.cos(el) * (L.rBall - 0.004 * S);
        const by = L.ballCenterY + Math.sin(el) * (L.rBall - 0.004 * S);
        const boss = makeMesh(`handle_boss_${tag}_${bTag}`, bossGeo, matSteel);
        boss.position.set(bx, by, 0);
        boss.rotation.z = sgn > 0 ? -(Math.PI * 0.5 - el) : (Math.PI * 0.5 - el);

        const hBolt = makeMesh(`handle_bolt_${tag}_${bTag}`, boltGeo, matBrass);
        hBolt.position.set(
          sgn * Math.cos(el) * (L.rBall + 0.012 * S),
          L.ballCenterY + Math.sin(el) * (L.rBall + 0.012 * S),
          0
        );
        hBolt.rotation.z = boss.rotation.z;
        animGroup.add(boss, hBolt);
      }
    }
    bossGeo.dispose();
    boltGeo.dispose();
  }

  // 10. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.ballCenterY + L.rBall + 0.014 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('grip_center', animGroup, [0, L.ballCenterY, 0], [0, 0, 0], {
    provides: 'prop_small'
  });

  addAutoCollider(ballCore, {
    name: 'col_medicine_ball',
    type: 'sphere',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (cradleRing) {
    addAutoCollider(cradleRing, {
      name: 'col_floor_cradle',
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