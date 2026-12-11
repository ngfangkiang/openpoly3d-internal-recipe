// Asset: round_wall_clock | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Sculpted midcentury round wall clock with 3D applied indices, 512px dial decal, articulated hands, optional twin bells & pendulum.

export const meta = {
  id: 'round_wall_clock',
  name: 'Round Wall Clock',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'timepiece_display', 'luminous_night_dial', 'customizable_colorway'],
  sceneTags: ['clock', 'wall_clock', 'timepiece', 'retro', 'interior', 'prop', 'vintage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear center wall mounting anchor flush against vertical wall surface',
    top_stack: 'Top crown anchor for hanging hook, small charm, or status indicator'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'midcentury_brass',
      options: ['midcentury_brass', 'studio_cream', 'railway_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    clockDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.56,
      step: 0.04
    },
    hasTopBells: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPendulum: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Midcentury Twin-Bell Clock',
      values: { colorway: 'midcentury_brass', accentColor: '', clockDiameter: 0.42, hasTopBells: true, hasPendulum: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Studio Wall Clock',
      values: { colorway: 'studio_cream', accentColor: '', clockDiameter: 0.32, hasTopBells: false, hasPendulum: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Railway Regulator',
      values: { colorway: 'railway_slate', accentColor: '', clockDiameter: 0.56, hasTopBells: true, hasPendulum: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminous Night Station Clock',
      values: { colorway: 'railway_slate', accentColor: '#00E5FF', clockDiameter: 0.46, hasTopBells: true, hasPendulum: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Heirloom Pendulum Clock',
      values: { colorway: 'midcentury_brass', accentColor: '#FF9E2C', clockDiameter: 0.44, hasTopBells: false, hasPendulum: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_desk_alarm_clock',
    'vintage_wall_thermometer',
    'brass_table_lamp',
    'wooden_wall_shelf'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeCogPoints, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['midcentury_brass', 'studio_cream', 'railway_slate'], 'midcentury_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const clockDiameter = clamp(options.clockDiameter, 0.32, 0.56, 0.42);
  const hasTopBells = options.hasTopBells !== undefined ? Boolean(options.hasTopBells) : true;
  const hasPendulum = options.hasPendulum !== undefined ? Boolean(options.hasPendulum) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, clockDiameter, hasTopBells, hasPendulum, nightMode, scale: scaleVal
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
    midcentury_brass: {
      body: '#7A4B2A',
      bezel: '#D4A24C',
      dark: '#2F353E',
      hands: '#242930',
      dialBg: '#FFF6E5',
      dialInk: '#2B241E',
      accent: '#D93B3B',
      backWood: '#5A3820'
    },
    studio_cream: {
      body: '#E8DFD1',
      bezel: '#B8C4D0',
      dark: '#3D444E',
      hands: '#252B33',
      dialBg: '#FDFBF7',
      dialInk: '#262C34',
      accent: '#FF7A2F',
      backWood: '#6E5A46'
    },
    railway_slate: {
      body: '#3B4450',
      bezel: '#C4CDD6',
      dark: '#232830',
      hands: '#1A1F26',
      dialBg: '#F4F7FA',
      dialInk: '#1D242E',
      accent: '#E03B4B',
      backWood: '#333A44'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.midcentury_brass;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const rOuter = clockDiameter * 0.5 * S;
  const caseDepth = 0.082 * S;
  const bumperDepth = 0.010 * S;
  const rDial = rOuter * 0.84;
  const rBezelOut = rOuter * 1.035;
  const rBezelIn = rDial * 0.985;
  const dialZ = bumperDepth + caseDepth * 0.66;
  const handBaseZ = dialZ + 0.011 * S;
  const bezelFrontZ = bumperDepth + caseDepth;
  const glassDomeZ = bezelFrontZ + 0.020 * S;
  const rBell = rOuter * 0.255;
  const pendDrop = rOuter * 0.88;
  const rBob = rOuter * 0.215;

  const L = strictLayout({
    S, rOuter, caseDepth, bumperDepth, rDial, rBezelOut, rBezelIn,
    dialZ, handBaseZ, bezelFrontZ, glassDomeZ, rBell, pendDrop, rBob,
    hasTopBells, hasPendulum
  });

  const matBody = makeMat('mat_clock_body', 'primary_surface', {
    color: pal.body,
    roughness: colorway === 'midcentury_brass' ? 0.72 : 0.44,
    metalness: 0.04,
    microKind: colorway === 'midcentury_brass' ? 'wood' : 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matBezel = makeMat('mat_clock_bezel', 'metal_hardware', {
    color: pal.bezel,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_clock_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.86,
    metalness: 0.05,
    microKind: 'rubber'
  });
  const matBack = makeMat('mat_clock_back', 'wood_natural', {
    color: pal.backWood,
    roughness: 0.78,
    metalness: 0.03
  });
  const matHands = makeMat('mat_clock_hands', 'metal_hardware', {
    color: pal.hands,
    roughness: 0.28,
    metalness: 0.52,
    hdrMetalness: 0.82
  });
  const matAccent = makeMat('mat_clock_accent', 'emissive_core', {
    color: accentHex,
    roughness: 0.16,
    metalness: 0.12,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_clock_glass', 'glass_clear', {
    color: '#D8EEF8',
    roughness: 0.08,
    metalness: 0.10,
    transparent: true,
    opacity: 0.20,
    depthWrite: false,
    side: THREE.FrontSide,
    clearcoat: 0.9,
    clearcoatRoughness: 0.06
  });

  const matDialDecal = makeCanvasDecal('mat_clock_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = Math.min(w, h) * 0.49;

    const grad = ctx2d.createRadialGradient(cx, cy - r * 0.12, r * 0.05, cx, cy, r);
    grad.addColorStop(0, pal.dialBg);
    grad.addColorStop(0.84, pal.dialBg);
    grad.addColorStop(1, '#D8CFC0');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.dialInk;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.91, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.85, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
      const isHour = i % 5 === 0;
      const r0 = r * (isHour ? 0.81 : 0.855);
      const r1 = r * 0.905;
      ctx2d.strokeStyle = isHour ? pal.dialInk : '#6A7078';
      ctx2d.lineWidth = isHour ? 5 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = pal.dialInk;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let hr = 1; hr <= 12; hr++) {
      const a = (hr / 12) * Math.PI * 2 - Math.PI * 0.5;
      const rn = r * 0.685;
      const isCard = hr % 3 === 0;
      ctx2d.font = `${isCard ? 'bold 42px' : 'bold 30px'} Georgia, serif`;
      ctx2d.fillText(String(hr), cx + Math.cos(a) * rn, cy + Math.sin(a) * rn, 68);
    }

    ctx2d.fillStyle = pal.dialInk;
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('CHRONO STUDIO', cx, cy - r * 0.28, r * 0.9);
    ctx2d.fillStyle = '#6A7078';
    ctx2d.font = 'bold 13px sans-serif';
    ctx2d.fillText('QUARTZ · EST. 1964', cx, cy + r * 0.34, r * 0.9);

    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
    ctx2d.stroke();
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.48,
    metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.midcentury_brass;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_clock_body) matByName.mat_clock_body.color.set(p.body);
    if (matByName.mat_clock_bezel) matByName.mat_clock_bezel.color.set(p.bezel);
    if (matByName.mat_clock_dark) matByName.mat_clock_dark.color.set(p.dark);
    if (matByName.mat_clock_back) matByName.mat_clock_back.color.set(p.backWood);
    if (matByName.mat_clock_hands) matByName.mat_clock_hands.color.set(p.hands);
    if (matByName.mat_clock_accent) {
      matByName.mat_clock_accent.color.set(aHex);
      setDayEmissive(matByName.mat_clock_accent, aHex, 0.12);
      setNightEmissive(matByName.mat_clock_accent, aHex, 1.45);
    }
  });

  const radialSeg = lodSeg(36, 20);

  // 1. Primary sculpted barrel case (watertight lathe rotated +Y -> +Z)
  const caseProfile = [
    [0, L.bumperDepth],
    [L.rOuter * 0.88, L.bumperDepth],
    [L.rOuter * 0.96, L.bumperDepth + L.caseDepth * 0.14],
    [L.rOuter * 1.00, L.bumperDepth + L.caseDepth * 0.42],
    [L.rOuter * 0.99, L.bumperDepth + L.caseDepth * 0.68],
    [L.rDial * 1.02, L.bumperDepth + L.caseDepth * 0.72],
    [L.rDial * 1.00, L.dialZ - 0.004 * S],
    [0, L.dialZ - 0.004 * S]
  ];
  const caseGeo = makeLatheProfile(caseProfile, radialSeg, null, 38);
  const caseMesh = markNamedPart(makeMesh('clock_case_body', caseGeo, matBody));
  caseMesh.rotation.x = Math.PI * 0.5;
  animGroup.add(caseMesh);
  caseGeo.dispose();

  // 2. Outer stepped metallic bezel ring (closed annular cross-section)
  const bezelProfile = [
    [L.rBezelIn, L.dialZ - 0.002 * S],
    [L.rOuter * 0.985, L.bumperDepth + L.caseDepth * 0.58],
    [L.rBezelOut, L.bumperDepth + L.caseDepth * 0.72],
    [L.rBezelOut * 0.992, L.bezelFrontZ - 0.010 * S],
    [L.rBezelOut * 0.955, L.bezelFrontZ],
    [L.rBezelIn * 1.025, L.bezelFrontZ],
    [L.rBezelIn, L.bezelFrontZ - 0.012 * S],
    [L.rBezelIn, L.dialZ - 0.002 * S]
  ];
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile(bezelProfile, radialSeg, null, 36));
  const bezelMesh = markNamedPart(makeMesh('clock_bezel_ring', bezelGeo, matBezel));
  bezelMesh.rotation.x = Math.PI * 0.5;
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  // 3. Four chunky diagonal bezel clamp lugs & rivets
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.020 * S, 0.032 * S, 0.005 * S, 2, 2.5));
  const lugRivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const lx = Math.cos(ang) * (L.rBezelOut * 0.985);
    const ly = Math.sin(ang) * (L.rBezelOut * 0.985);
    const lug = makeMesh(`clock_bezel_lug_${i + 1}`, lugGeo, matBezel);
    lug.position.set(lx, ly, L.bezelFrontZ - 0.018 * S);
    lug.rotation.z = ang + Math.PI * 0.5;
    animGroup.add(lug);

    const riv = makeMesh(`clock_bezel_rivet_${i + 1}`, lugRivetGeo, matDark);
    riv.position.set(Math.cos(ang) * (L.rBezelOut * 1.01), Math.sin(ang) * (L.rBezelOut * 1.01), L.bezelFrontZ - 0.012 * S);
    animGroup.add(riv);
  }
  lugGeo.dispose();
  lugRivetGeo.dispose();

  // 4. Flat dial backing disc + 512px circular canvas decal
  const dialDiscGeo = makeLatheProfile([
    [0, L.dialZ - 0.008 * S],
    [L.rDial, L.dialZ - 0.008 * S],
    [L.rDial, L.dialZ],
    [0, L.dialZ]
  ], radialSeg, null, 30);
  const dialDiscMesh = markNamedPart(makeMesh('clock_dial_plate', dialDiscGeo, matBack));
  dialDiscMesh.rotation.x = Math.PI * 0.5;
  animGroup.add(dialDiscMesh);
  dialDiscGeo.dispose();

  const dialDecalSize = L.rDial * 1.82;
  mountSurfaceDecal('clock_dial_face', dialDiscMesh, matDialDecal, [dialDecalSize, dialDecalSize], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. 3D Applied metallic hour indices & subtle luminous cardinal pips
  const majorIdxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.026 * S, 0.008 * S, 0.0025 * S, 1, 2.6));
  const minorIdxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, 0.016 * S, 0.006 * S, 0.002 * S, 1, 2.6));
  const pipGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);

  for (let hr = 0; hr < 12; hr++) {
    const a = (hr / 12) * Math.PI * 2;
    const isCard = hr % 3 === 0;
    const rIdx = L.rDial * 0.855;
    const ix = Math.sin(a) * rIdx;
    const iy = Math.cos(a) * rIdx;

    const idxMesh = makeMesh(`clock_index_${hr === 0 ? 12 : hr}`, isCard ? majorIdxGeo : minorIdxGeo, matBezel);
    idxMesh.position.set(ix, iy, L.dialZ + 0.0055 * S);
    idxMesh.rotation.z = -a;
    animGroup.add(idxMesh);

    if (isCard) {
      const rPip = L.rDial * 0.775;
      const pip = makeMesh(`clock_lume_pip_${hr === 0 ? 12 : hr}`, pipGeo, matAccent, false);
      pip.position.set(Math.sin(a) * rPip, Math.cos(a) * rPip, L.dialZ + 0.0055 * S);
      animGroup.add(pip);
    }
  }
  majorIdxGeo.dispose();
  minorIdxGeo.dispose();
  pipGeo.dispose();

  // Subtle luminous inner bezel halo ring (localized nightMode accent)
  const glowRingGeo = new THREE.TorusGeometry(L.rDial * 0.945, 0.0032 * S, 8, radialSeg);
  const glowRingMesh = makeMesh('clock_inner_glow_ring', glowRingGeo, matAccent, false);
  glowRingMesh.position.set(0, 0, L.dialZ + 0.010 * S);
  animGroup.add(glowRingMesh);
  glowRingGeo.dispose();

  // 6. Articulated clock hands (Zeroed Rest Pose pivots + 10:10:35 preview offset groups)
  const hourAngleZ = -((10 + 10 / 60) / 12) * Math.PI * 2;
  const minuteAngleZ = -(10 / 60) * Math.PI * 2;
  const secondAngleZ = -(35 / 60) * Math.PI * 2;

  const hourPivot = markNamedPart(mountPivotAtLocal('hour_hand_pivot', animGroup, [0, 0, L.handBaseZ], {
    role: 'clock_hour_hand',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: -1 / 720, spinAxis: 'z' }
  }));
  const hourOffset = makeOffsetGroup(hourPivot, 'hour_hand_offset', { rot: [0, 0, hourAngleZ] });
  const hourLen = L.rDial * 0.54;
  const hourHandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.011 * S, -0.024 * S],
    [0.011 * S, -0.024 * S],
    [0.009 * S, hourLen * 0.72],
    [0.014 * S, hourLen * 0.80],
    [0, hourLen],
    [-0.014 * S, hourLen * 0.80],
    [-0.009 * S, hourLen * 0.72]
  ], 0.0045 * S, 0.0012 * S, { axis: 'z', bevelSegments: 1 }));
  const hourHandMesh = markNamedPart(makeMesh('clock_hour_hand', hourHandGeo, matHands));
  hourOffset.add(hourHandMesh);
  hourHandGeo.dispose();

  const hourLumeGeo = makeRoundedBox(0.0045 * S, hourLen * 0.48, 0.0024 * S, 0.001 * S, 1, 2.4);
  const hourLume = makeMesh('clock_hour_lume', hourLumeGeo, matAccent, false);
  hourLume.position.set(0, hourLen * 0.42, 0.0028 * S);
  hourOffset.add(hourLume);
  hourLumeGeo.dispose();

  const minutePivot = markNamedPart(mountPivotAtLocal('minute_hand_pivot', animGroup, [0, 0, L.handBaseZ + 0.0075 * S], {
    role: 'clock_minute_hand',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: -1 / 60, spinAxis: 'z' }
  }));
  const minuteOffset = makeOffsetGroup(minutePivot, 'minute_hand_offset', { rot: [0, 0, minuteAngleZ] });
  const minLen = L.rDial * 0.78;
  const minHandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.0085 * S, -0.030 * S],
    [0.0085 * S, -0.030 * S],
    [0.0065 * S, minLen * 0.84],
    [0, minLen],
    [-0.0065 * S, minLen * 0.84]
  ], 0.0040 * S, 0.0010 * S, { axis: 'z', bevelSegments: 1 }));
  const minHandMesh = markNamedPart(makeMesh('clock_minute_hand', minHandGeo, matHands));
  minuteOffset.add(minHandMesh);
  minHandGeo.dispose();

  const minLumeGeo = makeRoundedBox(0.0036 * S, minLen * 0.56, 0.0022 * S, 0.0008 * S, 1, 2.4);
  const minLume = makeMesh('clock_minute_lume', minLumeGeo, matAccent, false);
  minLume.position.set(0, minLen * 0.48, 0.0024 * S);
  minuteOffset.add(minLume);
  minLumeGeo.dispose();

  const secondPivot = markNamedPart(mountPivotAtLocal('second_hand_pivot', animGroup, [0, 0, L.handBaseZ + 0.014 * S], {
    role: 'clock_second_hand',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: -1.0, spinAxis: 'z' }
  }));
  const secondOffset = makeOffsetGroup(secondPivot, 'second_hand_offset', { rot: [0, 0, secondAngleZ] });
  const secLen = L.rDial * 0.84;
  const secHandGeo = makeBeveledExtrude([
    [-0.0032 * S, -L.rDial * 0.22],
    [0.0032 * S, -L.rDial * 0.22],
    [0.0020 * S, secLen],
    [-0.0020 * S, secLen]
  ], 0.0026 * S, 0.0006 * S, { axis: 'z', bevelSegments: 1 });
  const secHandMesh = markNamedPart(makeMesh('clock_second_hand', secHandGeo, matAccent, false));
  secondOffset.add(secHandMesh);
  secHandGeo.dispose();

  const counterWeightGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.0034 * S, 12);
  counterWeightGeo.rotateX(Math.PI * 0.5);
  const counterWeight = makeMesh('clock_second_counterweight', counterWeightGeo, matAccent, false);
  counterWeight.position.set(0, -L.rDial * 0.16, 0);
  secondOffset.add(counterWeight);
  counterWeightGeo.dispose();

  // Center brass spindle cap nut
  const capNutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.015 * S, 0.007 * S],
    [0.009 * S, 0.012 * S],
    [0, 0.013 * S]
  ], 16, null, 35));
  const capNut = markNamedPart(makeMesh('clock_center_cap', capNutGeo, matBezel));
  capNut.rotation.x = Math.PI * 0.5;
  capNut.position.set(0, 0, L.handBaseZ + 0.012 * S);
  animGroup.add(capNut);
  capNutGeo.dispose();

  // 7. Domed front crystal lens (convex watch glass clear of center cap)
  const glassProfile = [
    [L.rBezelIn * 1.005, L.bezelFrontZ - 0.006 * S],
    [L.rBezelIn * 0.82, L.bezelFrontZ + 0.007 * S],
    [L.rBezelIn * 0.52, L.bezelFrontZ + 0.016 * S],
    [L.rBezelIn * 0.24, L.glassDomeZ - 0.001 * S],
    [0, L.glassDomeZ]
  ];
  const glassGeo = makeLatheProfile(glassProfile, radialSeg, null, 60);
  const glassMesh = markNamedPart(makeMesh('clock_crystal_glass', glassGeo, matGlass, false));
  glassMesh.rotation.x = Math.PI * 0.5;
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 8. Back-3/4 Polish: Rear quartz movement box, battery hatch, time-set gear, keyhole hanger & 4 wall bumpers
  const bumperGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.016 * S, L.bumperDepth + 0.006 * S],
    [0, L.bumperDepth + 0.006 * S]
  ], 12, null, 30);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI * 0.5 + Math.PI * 0.25;
    const rb = L.rOuter * 0.72;
    const bump = makeMesh(`clock_wall_bumper_${i + 1}`, bumperGeo, matDark);
    bump.rotation.x = Math.PI * 0.5;
    bump.position.set(Math.cos(a) * rb, Math.sin(a) * rb, 0);
    animGroup.add(bump);
  }
  bumperGeo.dispose();

  const gearBoxW = L.rOuter * 0.56;
  const gearBoxH = L.rOuter * 0.58;
  const gearBoxD = 0.014 * S;
  const gearBoxGeo = makeRoundedBox(gearBoxW, gearBoxH, gearBoxD, 0.006 * S, 2, 2.5);
  const gearBox = markNamedPart(makeMesh('clock_rear_movement_box', gearBoxGeo, matDark));
  gearBox.position.set(0, -L.rOuter * 0.04, L.bumperDepth + 0.002 * S);
  animGroup.add(gearBox);
  gearBoxGeo.dispose();

  const batteryCoverGeo = makeRoundedBox(gearBoxW * 0.76, gearBoxH * 0.34, 0.006 * S, 0.002 * S, 1, 2.4);
  const batteryCover = makeMesh('clock_battery_cover', batteryCoverGeo, matBack);
  batteryCover.position.set(0, -L.rOuter * 0.16, L.bumperDepth - 0.004 * S);
  animGroup.add(batteryCover);
  batteryCoverGeo.dispose();

  const setKnobGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(14, 0.018 * S, 0.0145 * S, 0.45),
    0.008 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const setKnob = markNamedPart(makeMesh('clock_time_set_wheel', setKnobGeo, matBezel));
  setKnob.position.set(0, L.rOuter * 0.07, L.bumperDepth - 0.005 * S);
  animGroup.add(setKnob);
  setKnobGeo.dispose();

  const hangerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.008 * S, 0.003 * S, 1, 2.5));
  const hanger = makeMesh('clock_keyhole_hanger', hangerGeo, matBezel);
  hanger.position.set(0, L.rOuter * 0.48, L.bumperDepth - 0.001 * S);
  animGroup.add(hanger);
  hangerGeo.dispose();

  // 9. Structure Knob #1: Optional Twin Retro Top Bells vs. Minimalist Hanging Crown
  let topAnchorY = L.rBezelOut + 0.035 * S;
  if (L.hasTopBells) {
    const bellMidZ = L.bumperDepth + L.caseDepth * 0.50;
    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBell * 0.92, 0],
      [L.rBell * 1.00, L.rBell * 0.10],
      [L.rBell * 0.94, L.rBell * 0.36],
      [L.rBell * 0.66, L.rBell * 0.66],
      [L.rBell * 0.28, L.rBell * 0.80],
      [0, L.rBell * 0.84]
    ], lodSeg(24, 14), null, 45));
    const finialGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
    const bellAngles = [-0.62, 0.62];
    const handlePts = [];

    for (const [bIdx, bAng] of bellAngles.entries()) {
      const sx = Math.sin(bAng);
      const sy = Math.cos(bAng);
      const pStart = [sx * (L.rOuter * 0.90), sy * (L.rOuter * 0.90), bellMidZ];
      const pEnd = [sx * (L.rOuter * 1.14), sy * (L.rOuter * 1.14), bellMidZ];
      makeStrutBetween(`clock_bell_post_${bIdx + 1}`, pStart, pEnd, [0.011 * S, 0.008 * S], matBezel, {
        embed: 0.010 * S, radialSeg: 10, parent: animGroup
      });

      const bell = markNamedPart(makeMesh(`clock_top_bell_${bIdx + 1}`, bellGeo, matBezel));
      bell.position.set(sx * (L.rOuter * 1.07), sy * (L.rOuter * 1.07), bellMidZ);
      bell.rotation.z = -bAng;
      animGroup.add(bell);

      const finial = makeMesh(`clock_bell_finial_${bIdx + 1}`, finialGeo, matDark);
      finial.position.set(
        sx * (L.rOuter * 1.07 + L.rBell * 0.84),
        sy * (L.rOuter * 1.07 + L.rBell * 0.84),
        bellMidZ
      );
      animGroup.add(finial);
    }
    bellGeo.dispose();
    finialGeo.dispose();

    // Curved carry handle arching between the two bell mounts
    for (let k = 0; k <= 10; k++) {
      const u = k / 10;
      const a = -0.62 + u * 1.24;
      const rArc = L.rOuter * 1.08 + Math.sin(u * Math.PI) * (L.rBell * 1.08);
      handlePts.push([Math.sin(a) * rArc, Math.cos(a) * rArc, bellMidZ]);
    }
    const handleGeo = makeTaperedTube(handlePts, 0.0075 * S, lodSeg(18, 10), 10, { profile: 'round', capEnds: true });
    const handleMesh = markNamedPart(makeMesh('clock_top_handle', handleGeo, matBezel));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    // Center hammer striker between twin bells
    makeStrutBetween('clock_hammer_stem', [0, L.rOuter * 0.92, bellMidZ], [0, L.rOuter * 1.19, bellMidZ], 0.0055 * S, matDark, {
      embed: 0.010 * S, radialSeg: 8, parent: animGroup
    });
    const hammerGeo = makeRoundedBox(0.032 * S, 0.015 * S, 0.015 * S, 0.006 * S, 2, 2.4);
    const hammerMesh = markNamedPart(makeMesh('clock_hammer_head', hammerGeo, matBezel));
    hammerMesh.position.set(0, L.rOuter * 1.20, bellMidZ);
    animGroup.add(hammerMesh);
    hammerGeo.dispose();

    topAnchorY = L.rOuter * 1.08 + L.rBell * 1.12;
  } else {
    const crownBaseGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.018 * S, 0.018 * S],
      [0.012 * S, 0.026 * S],
      [0, 0.028 * S]
    ], 14, null, 35);
    const crownBase = markNamedPart(makeMesh('clock_crown_collar', crownBaseGeo, matBezel));
    crownBase.position.set(0, L.rOuter * 0.95, L.bumperDepth + L.caseDepth * 0.50);
    animGroup.add(crownBase);
    crownBaseGeo.dispose();

    const crownRingGeo = new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, 18);
    const crownRing = markNamedPart(makeMesh('clock_crown_ring', crownRingGeo, matBezel));
    crownRing.position.set(0, L.rOuter * 0.95 + 0.044 * S, L.bumperDepth + L.caseDepth * 0.50);
    animGroup.add(crownRing);
    crownRingGeo.dispose();

    topAnchorY = L.rOuter * 0.95 + 0.072 * S;
  }

  // 10. Structure Knob #2: Optional Swinging Brass Pendulum Assembly
  if (L.hasPendulum) {
    const pendZ = L.bumperDepth + L.caseDepth * 0.36;
    const throatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rOuter * 0.34, 0.048 * S, 0.036 * S, 0.008 * S, 2, 2.5));
    const throatMesh = markNamedPart(makeMesh('clock_pendulum_throat', throatGeo, matBody));
    throatMesh.position.set(0, -L.rOuter * 0.96, pendZ);
    animGroup.add(throatMesh);
    throatGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rOuter * 0.28, 0.016 * S, 0.040 * S, 0.004 * S, 1, 2.6));
    const collarMesh = makeMesh('clock_pendulum_collar', collarGeo, matBezel);
    collarMesh.position.set(0, -L.rOuter * 1.04, pendZ);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const pendPivot = markNamedPart(mountPivotAtLocal('pendulum_pivot', animGroup, [0, -L.rOuter * 0.92, pendZ], {
      role: 'pendulum_swing',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-20, 20] },
      idleMotion: { swayAmpDeg: 11, swayHz: 0.5 }
    }));
    const pendOffset = makeOffsetGroup(pendPivot, 'pendulum_swing_offset', { rot: [0, 0, 0.14] });

    makeStrutBetween('clock_pendulum_rod', [0, 0, 0], [0, -L.pendDrop, 0], [0.006 * S, 0.005 * S], matBezel, {
      embed: 0.010 * S, radialSeg: 10, parent: pendOffset
    });

    const bobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.014 * S],
      [L.rBob * 0.45, -0.012 * S],
      [L.rBob * 0.88, -0.006 * S],
      [L.rBob, 0],
      [L.rBob * 0.88, 0.006 * S],
      [L.rBob * 0.45, 0.012 * S],
      [0, 0.014 * S]
    ], lodSeg(24, 14), null, 45));
    const bobMesh = markNamedPart(makeMesh('clock_pendulum_bob', bobGeo, matBezel));
    bobMesh.rotation.x = Math.PI * 0.5;
    bobMesh.position.set(0, -L.pendDrop, 0);
    pendOffset.add(bobMesh);
    bobGeo.dispose();

    const bobBossGeo = new THREE.SphereGeometry(L.rBob * 0.24, 12, 8);
    bobBossGeo.scale(1, 1, 0.45);
    const bobBoss = makeMesh('clock_pendulum_boss', bobBossGeo, matAccent, false);
    bobBoss.position.set(0, -L.pendDrop, 0.012 * S);
    pendOffset.add(bobBoss);
    bobBossGeo.dispose();

    const regNutGeo = makeLatheProfile([
      [0, -0.022 * S],
      [0.010 * S, -0.016 * S],
      [0.008 * S, 0],
      [0, 0]
    ], 12, null, 35);
    const regNut = makeMesh('clock_pendulum_nut', regNutGeo, matDark);
    regNut.position.set(0, -L.pendDrop - L.rBob * 0.96, 0);
    pendOffset.add(regNut);
    regNutGeo.dispose();
  }

  // 11. Sockets & Analytical Physics Collider
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, Math.PI, 0], {
    provides: 'prop_small'
  });
  addSocket('top_stack', animGroup, [0, topAnchorY, L.bumperDepth + L.caseDepth * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_clock_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}