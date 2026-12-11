// Asset: oversized_pocket_watch | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'oversized_pocket_watch',
  name: 'Oversized Pocket Watch',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'clockwork_prop', 'customizable_colorway'],
  sceneTags: ['pocket_watch', 'clockwork', 'horology', 'retro', 'vintage', 'timepiece', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the recessed watch dial well for status VFX or tiny relic props',
    top_stack: 'Crown center of the domed hunter lid for stacking small curios when closed'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'obsidian_silver', 'rose_chronometer']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.76,
      max: 1.24,
      step: 0.04
    },
    hasFobChain: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.5,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Antique Brass Chronometer',
      values: { colorway: 'antique_brass', accentColor: '', caseDiameter: 0.96, hasFobChain: true, openAmount: 0.5, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Pocket Case',
      values: { colorway: 'obsidian_silver', accentColor: '', caseDiameter: 0.76, hasFobChain: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Rose Exhibition Watch',
      values: { colorway: 'rose_chronometer', accentColor: '', caseDiameter: 1.24, hasFobChain: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Luminous Chronometer',
      values: { colorway: 'obsidian_silver', accentColor: '#00E5FF', caseDiameter: 1.00, hasFobChain: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Desk Timepiece',
      values: { colorway: 'rose_chronometer', accentColor: '#FF9E2C', caseDiameter: 1.12, hasFobChain: false, openAmount: 0.9, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_brass_compass',
    'clockwork_desk_orrery',
    'antique_hourglass_timer',
    'mechanical_metronome_prop'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeCogPoints,
    makeBeveledExtrude, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'obsidian_silver', 'rose_chronometer'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseDiameter = clamp(options.caseDiameter, 0.76, 1.24, 0.96);
  const hasFobChain = options.hasFobChain !== undefined ? Boolean(options.hasFobChain) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.5);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseDiameter, hasFobChain, openAmount, nightMode, scale: scaleVal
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
    antique_brass: {
      caseMetal: '#C9963E',
      trimMetal: '#E6BC65',
      darkMetal: '#363C47',
      handsMetal: '#1F3B6D',
      enamel: '#FBF3E1',
      velvet: '#6E2431',
      gem: '#FF3B6B',
      dialInk: '#251D17',
      dialRing: '#B5832E'
    },
    obsidian_silver: {
      caseMetal: '#424954',
      trimMetal: '#C8D2DE',
      darkMetal: '#262B33',
      handsMetal: '#D8E3F0',
      enamel: '#1D232E',
      velvet: '#2A3347',
      gem: '#00E5FF',
      dialInk: '#EEF4FA',
      dialRing: '#8FA2B8'
    },
    rose_chronometer: {
      caseMetal: '#C97F6B',
      trimMetal: '#EBC299',
      darkMetal: '#4B3635',
      handsMetal: '#2B3A55',
      enamel: '#FFF6EB',
      velvet: '#4B283A',
      gem: '#FF9E2C',
      dialInk: '#3A231E',
      dialRing: '#BA715C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const rCase = caseDiameter * 0.5 * S;
  const rDial = rCase * 0.82;
  const rDialPlate = rDial - 0.005 * S;
  const caseBotY = 0.018 * S;
  const caseH = 0.21 * S;
  const caseTopY = caseBotY + caseH;
  const caseMidY = caseBotY + caseH * 0.50;
  const dialFloorY = caseTopY - 0.068 * S;
  const dialPlateH = 0.012 * S;
  const dialTopY = dialFloorY + dialPlateH;
  const gearY = dialTopY + 0.009 * S;
  const hourHandY = dialTopY + 0.022 * S;
  const minuteHandY = dialTopY + 0.032 * S;
  const secondHandY = dialTopY + 0.041 * S;
  const lidHingeY = caseTopY - 0.004 * S;
  const lidHingeZ = -(rCase + 0.010 * S);
  const lidCenterZLocal = -lidHingeZ;
  const rLid = rCase * 0.985;
  const lidWall = 0.020 * S;
  const lidApexY = 0.094 * S;
  const rCrown = 0.068 * S;
  const crownNeckLen = 0.115 * S;
  const crownX = rCase + crownNeckLen;

  const L = strictLayout({
    S, rCase, rDial, rDialPlate, caseBotY, caseH, caseTopY, caseMidY,
    dialFloorY, dialPlateH, dialTopY, gearY, hourHandY, minuteHandY, secondHandY,
    lidHingeY, lidHingeZ, lidCenterZLocal, rLid, lidWall, lidApexY,
    rCrown, crownNeckLen, crownX
  });

  const matCase = makeMat('mat_watch_case', 'metal_hardware', {
    color: pal.caseMetal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_watch_trim', 'secondary_trim', {
    color: pal.trimMetal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matDarkMetal = makeMat('mat_watch_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matHands = makeMat('mat_watch_hands', 'metal_hardware', {
    color: pal.handsMetal, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.88
  });
  const matEnamel = makeMat('mat_watch_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.44, metalness: 0.04
  });
  const matVelvet = makeMat('mat_watch_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_watch_crystal', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
  });
  const matGem = makeMat('mat_watch_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_watch_case) matByName.mat_watch_case.color.set(p.caseMetal);
    if (matByName.mat_watch_trim) matByName.mat_watch_trim.color.set(p.trimMetal);
    if (matByName.mat_watch_dark_metal) matByName.mat_watch_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_watch_hands) matByName.mat_watch_hands.color.set(p.handsMetal);
    if (matByName.mat_watch_enamel) matByName.mat_watch_enamel.color.set(p.enamel);
    if (matByName.mat_watch_velvet) matByName.mat_watch_velvet.color.set(p.velvet);
    if (matByName.mat_watch_gem) {
      matByName.mat_watch_gem.color.set(gHex);
      setDayEmissive(matByName.mat_watch_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_watch_gem, gHex, 1.35);
    }
  });

  // 1. Sculpted Main Watch Case Body (watertight Lathe with recessed dial well)
  const caseGeo = makeLatheProfile([
    [0, 0],
    [L.rCase * 0.62, 0.005 * S],
    [L.rCase * 0.85, 0.024 * S],
    [L.rCase * 0.97, 0.062 * S],
    [L.rCase, L.caseH * 0.50],
    [L.rCase * 0.97, L.caseH * 0.80],
    [L.rCase * 0.93, L.caseH],
    [L.rCase * 0.85, L.caseH],
    [L.rCase * 0.83, L.caseH - 0.024 * S],
    [L.rDial, L.caseH - 0.028 * S],
    [L.rDial, L.caseH - 0.068 * S],
    [0, L.caseH - 0.068 * S]
  ], 32);
  const caseMesh = markNamedPart(makeMesh('watch_case_body', caseGeo, matCase));
  caseMesh.position.set(0, L.caseBotY, 0);
  animGroup.add(caseMesh);
  caseGeo.dispose();

  // Inner bezel gold chapter ring
  const chapterRingGeo = new THREE.TorusGeometry(L.rDial + 0.006 * S, 0.011 * S, 10, 32);
  const chapterRing = makeMesh('watch_chapter_ring', chapterRingGeo, matTrim);
  chapterRing.rotation.x = Math.PI / 2;
  chapterRing.position.set(0, L.caseTopY - 0.022 * S, 0);
  animGroup.add(chapterRing);
  chapterRingGeo.dispose();

  // 4 Velvet-Cushioned Brass Cradle Feet (rock-solid floor contact at y = 0)
  const footPadGeo = makeLatheProfile([
    [0, 0],
    [0.056 * S, 0],
    [0.060 * S, 0.014 * S],
    [0.048 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 12);
  const footTrimGeo = new THREE.TorusGeometry(0.054 * S, 0.009 * S, 8, 16);
  const footAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
  for (let i = 0; i < footAngles.length; i++) {
    const a = footAngles[i];
    const fx = Math.cos(a) * L.rCase * 0.64;
    const fz = Math.sin(a) * L.rCase * 0.64;
    const footPad = makeMesh(`watch_foot_pad_${i + 1}`, footPadGeo, matVelvet);
    footPad.position.set(fx, 0, fz);
    animGroup.add(footPad);

    const footRing = makeMesh(`watch_foot_collar_${i + 1}`, footTrimGeo, matTrim);
    footRing.rotation.x = Math.PI / 2;
    footRing.position.set(fx, 0.016 * S, fz);
    animGroup.add(footRing);
  }
  footPadGeo.dispose();
  footTrimGeo.dispose();

  // Coin-edge perimeter fluting ribs (skipping -Z hinge, +Z clasp, +X crown)
  const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.caseH * 0.56, 0.020 * S, 0.006 * S, 1, 2.4));
  const fluteCount = 24;
  for (let i = 0; i < fluteCount; i++) {
    const ang = (i / fluteCount) * Math.PI * 2;
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);
    if (Math.abs(cosA) < 0.26 && Math.abs(sinA) > 0.90) continue;
    if (cosA > 0.90 && Math.abs(sinA) < 0.26) continue;
    const rib = makeMesh(`watch_flute_${i + 1}`, fluteGeo, matTrim);
    rib.position.set(cosA * (L.rCase - 0.002 * S), L.caseMidY, sinA * (L.rCase - 0.002 * S));
    rib.rotation.y = -ang;
    animGroup.add(rib);
  }
  fluteGeo.dispose();

  // 2. Recessed Enamel Dial Plate + 512px Circular Roman Numeral Decal
  const dialGeo = makeLatheProfile([
    [0, 0],
    [L.rDialPlate, 0],
    [L.rDialPlate, L.dialPlateH],
    [0, L.dialPlateH]
  ], 32);
  const dialPlate = markNamedPart(makeMesh('watch_dial_plate', dialGeo, matEnamel));
  dialPlate.position.set(0, L.dialFloorY, 0);
  animGroup.add(dialPlate);
  dialGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_watch_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.48;
    ctx2d.fillStyle = pal.enamel;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.dialRing;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.94, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.dialInk;
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.87, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let m = 0; m < 60; m++) {
      const a = (m / 60) * Math.PI * 2 - Math.PI * 0.5;
      const isHour = m % 5 === 0;
      const r0 = rad * (isHour ? 0.81 : 0.85);
      const r1 = rad * 0.92;
      ctx2d.strokeStyle = isHour ? pal.dialInk : pal.dialRing;
      ctx2d.lineWidth = isHour ? 5 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();
    }

    const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    ctx2d.fillStyle = pal.dialInk;
    ctx2d.font = 'bold 40px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let n = 0; n < 12; n++) {
      const a = (n / 12) * Math.PI * 2 - Math.PI * 0.5;
      const nx = cx + Math.cos(a) * rad * 0.67;
      const ny = cy + Math.sin(a) * rad * 0.67;
      ctx2d.fillText(numerals[n], nx, ny, 76);
    }

    ctx2d.strokeStyle = pal.dialRing;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.46, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.dialRing;
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.fillText('CHRONO · 1889', cx, cy - rad * 0.25, 190);

    // Lower escapement aperture backdrop at 6 o'clock
    ctx2d.fillStyle = pal.darkMetal;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + rad * 0.26, rad * 0.20, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.dialRing;
    ctx2d.lineWidth = 5;
    ctx2d.stroke();
  }, {
    size: 512,
    clipCircle: true,
    roughness: 0.38,
    metalness: 0.08
  });

  mountSurfaceDecal('watch_dial_face_decal', dialPlate, matDialDecal, [L.rDialPlate * 1.82, L.rDialPlate * 1.82], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Exposed Horology Escapement Gears & Ruby Bearings at 6 o'clock (+Z)
  const gearMainGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, L.rDial * 0.17, L.rDial * 0.125, 0.52),
    0.008 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 }
  ));
  const gearMain = markNamedPart(makeMesh('watch_escapement_gear_main', gearMainGeo, matTrim));
  gearMain.position.set(-L.rDial * 0.04, L.gearY, L.rDial * 0.25);
  animGroup.add(gearMain);
  gearMainGeo.dispose();

  const gearSubGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(9, L.rDial * 0.11, L.rDial * 0.078, 0.52),
    0.008 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 }
  ));
  const gearSub = makeMesh('watch_escapement_gear_sub', gearSubGeo, matCase);
  gearSub.position.set(L.rDial * 0.11, L.gearY + 0.003 * S, L.rDial * 0.29);
  gearSub.rotation.y = 0.35;
  animGroup.add(gearSub);
  gearSubGeo.dispose();

  const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rDial * 0.34, 0.006 * S, 0.022 * S, 0.003 * S, 1, 2.2));
  const balanceBridge = makeMesh('watch_balance_bridge', bridgeGeo, matTrim);
  balanceBridge.position.set(L.rDial * 0.02, L.gearY + 0.008 * S, L.rDial * 0.27);
  balanceBridge.rotation.y = -0.18;
  animGroup.add(balanceBridge);
  bridgeGeo.dispose();

  const bearingGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.008 * S, 10);
  const bearingA = makeMesh('watch_ruby_bearing_1', bearingGeo, matGem, false);
  bearingA.position.set(-L.rDial * 0.04, L.gearY + 0.009 * S, L.rDial * 0.25);
  animGroup.add(bearingA);
  const bearingB = makeMesh('watch_ruby_bearing_2', bearingGeo, matGem, false);
  bearingB.position.set(L.rDial * 0.11, L.gearY + 0.010 * S, L.rDial * 0.29);
  animGroup.add(bearingB);
  bearingGeo.dispose();

  // 4. Articulated 3D Clock Hands (Zeroed Rest Pose + 10:10 Offset + idleMotion)
  const hourPivot = markNamedPart(mountPivotAtLocal('hour_hand_pivot', animGroup, [0, L.hourHandY, 0], {
    role: 'clock_hand_hour',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 0.08, spinAxis: 'y' }
  }));
  const hourOffset = makeOffsetGroup(hourPivot, 'hour_hand_offset', { rot: [0, 0.96, 0] });
  const hourLen = L.rDial * 0.56;
  const hourHandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.016 * S, -0.055 * S],
    [0.016 * S, -0.055 * S],
    [0.012 * S, hourLen * 0.62],
    [0.028 * S, hourLen * 0.78],
    [0, hourLen],
    [-0.028 * S, hourLen * 0.78],
    [-0.012 * S, hourLen * 0.62]
  ], 0.006 * S, 0.0018 * S, { axis: 'y', bevelSegments: 1 }));
  const hourHandMesh = makeMesh('watch_hour_hand', hourHandGeo, matHands);
  hourHandMesh.rotation.y = Math.PI;
  hourOffset.add(hourHandMesh);
  hourHandGeo.dispose();

  const minutePivot = markNamedPart(mountPivotAtLocal('minute_hand_pivot', animGroup, [0, L.minuteHandY, 0], {
    role: 'clock_hand_minute',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 1.0, spinAxis: 'y' }
  }));
  const minuteOffset = makeOffsetGroup(minutePivot, 'minute_hand_offset', { rot: [0, -0.96, 0] });
  const minLen = L.rDial * 0.80;
  const minuteHandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.012 * S, -0.068 * S],
    [0.012 * S, -0.068 * S],
    [0.009 * S, minLen * 0.74],
    [0.019 * S, minLen * 0.84],
    [0, minLen],
    [-0.019 * S, minLen * 0.84],
    [-0.009 * S, minLen * 0.74]
  ], 0.005 * S, 0.0015 * S, { axis: 'y', bevelSegments: 1 }));
  const minuteHandMesh = makeMesh('watch_minute_hand', minuteHandGeo, matHands);
  minuteHandMesh.rotation.y = Math.PI;
  minuteOffset.add(minuteHandMesh);
  minuteHandGeo.dispose();

  const secondPivot = markNamedPart(mountPivotAtLocal('second_hand_pivot', animGroup, [0, L.secondHandY, 0], {
    role: 'clock_hand_second',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12.0, spinAxis: 'y' }
  }));
  const secondOffset = makeOffsetGroup(secondPivot, 'second_hand_offset', { rot: [0, 2.28, 0] });
  const secLen = L.rDial * 0.82;
  const secHandGeo = makeRoundedBox(0.008 * S, 0.004 * S, secLen + 0.08 * S, 0.0015 * S, 1, 2.2);
  const secHandMesh = makeMesh('watch_second_hand', secHandGeo, matTrim);
  secHandMesh.position.set(0, 0, -(secLen - 0.08 * S) * 0.5);
  secondOffset.add(secHandMesh);
  secHandGeo.dispose();

  const pinionCapGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.026 * S, 0.012 * S],
    [0.014 * S, 0.020 * S],
    [0, 0.022 * S]
  ], 16);
  const pinionCap = makeMesh('watch_center_pinion', pinionCapGeo, matTrim);
  pinionCap.position.set(0, L.hourHandY - 0.004 * S, 0);
  animGroup.add(pinionCap);
  pinionCapGeo.dispose();

  // 5. Domed Crystal Glass Lens (FrontSide, depthWrite: false)
  const rGlass = L.rCase * 0.84;
  const glassGeo = makeLatheProfile([
    [0, 0.048 * S],
    [rGlass * 0.36, 0.044 * S],
    [rGlass * 0.68, 0.030 * S],
    [rGlass * 0.92, 0.012 * S],
    [rGlass, 0],
    [rGlass, 0.008 * S],
    [rGlass * 0.92, 0.020 * S],
    [rGlass * 0.68, 0.038 * S],
    [rGlass * 0.36, 0.052 * S],
    [0, 0.056 * S]
  ], 28);
  const crystalMesh = markNamedPart(makeMesh('watch_crystal_glass', glassGeo, matGlass, false));
  crystalMesh.position.set(0, L.caseTopY - 0.024 * S, 0);
  animGroup.add(crystalMesh);
  glassGeo.dispose();

  // 6. Front Release Clasp & Glowing Gem Push-Button (+Z)
  const claspBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.072 * S, 0.048 * S, 0.012 * S, 2, 2.4));
  const claspBody = markNamedPart(makeMesh('watch_front_clasp', claspBodyGeo, matTrim));
  claspBody.position.set(0, L.lidHingeY - 0.028 * S, L.rCase + 0.008 * S);
  animGroup.add(claspBody);
  claspBodyGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.025 * S, 0)));
  const claspGem = markNamedPart(makeMesh('watch_clasp_gem', claspGemGeo, matGem, false));
  claspGem.position.set(0, L.lidHingeY - 0.026 * S, L.rCase + 0.034 * S);
  claspGem.scale.set(1.15, 0.90, 0.72);
  animGroup.add(claspGem);
  claspGemGeo.dispose();

  // 7. Sculpted Knuckle Hinge Barrel (-Z) & Hinged Hollow Hunter Lid
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const knuckleGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.056 * S, 12);
  for (const [kIdx, kx] of [[1, -0.068 * S], [2, 0], [3, 0.068 * S]]) {
    const knuckle = makeMesh(`watch_hinge_knuckle_${kIdx}`, knuckleGeo, kIdx === 2 ? matTrim : matCase);
    knuckle.rotation.z = Math.PI / 2;
    knuckle.position.set(kx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.215 * S, 10);
  const hingePin = makeMesh('watch_hinge_pin', hingePinGeo, matDarkMetal);
  hingePin.rotation.z = Math.PI / 2;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // Hollow Domed Hunter Lid (watertight double-walled Lathe clearing the crystal dome)
  const lidGeo = makeLatheProfile([
    [0, L.lidApexY - L.lidWall],
    [L.rLid * 0.42, L.lidApexY - L.lidWall - 0.012 * S],
    [L.rLid * 0.76, L.lidApexY * 0.56 - L.lidWall],
    [L.rLid - L.lidWall, 0.012 * S],
    [L.rLid - L.lidWall, -0.006 * S],
    [L.rLid, -0.006 * S],
    [L.rLid, 0.018 * S],
    [L.rLid * 0.94, 0.044 * S],
    [L.rLid * 0.76, L.lidApexY * 0.72],
    [L.rLid * 0.42, L.lidApexY - 0.008 * S],
    [0, L.lidApexY]
  ], 32);
  const lidMesh = markNamedPart(makeMesh('watch_hunter_lid', lidGeo, matCase));
  lidMesh.position.set(0, 0, L.lidCenterZLocal);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRimGeo = new THREE.TorusGeometry(L.rLid - 0.006 * S, 0.012 * S, 10, 32);
  const lidRim = makeMesh('watch_lid_bezel_rim', lidRimGeo, matTrim);
  lidRim.rotation.x = Math.PI / 2;
  lidRim.position.set(0, 0.008 * S, L.lidCenterZLocal);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const lidThumbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.022 * S, 0.046 * S, 0.007 * S, 1, 2.2));
  const lidThumbTab = makeMesh('watch_lid_thumb_tab', lidThumbGeo, matTrim);
  lidThumbTab.position.set(0, 0.006 * S, L.lidCenterZLocal + L.rLid + 0.006 * S);
  lidOffset.add(lidThumbTab);
  lidThumbGeo.dispose();

  // Raised Lid Crest Boss + Circular Sunburst Decal
  const rCrest = L.rCase * 0.40;
  const lidCrestGeo = makeLatheProfile([
    [0, 0],
    [rCrest, 0],
    [rCrest * 0.95, 0.022 * S],
    [0, 0.022 * S]
  ], 24);
  const lidCrestBoss = markNamedPart(makeMesh('watch_lid_crest_boss', lidCrestGeo, matTrim));
  lidCrestBoss.position.set(0, L.lidApexY - 0.010 * S, L.lidCenterZLocal);
  lidOffset.add(lidCrestBoss);
  lidCrestGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_watch_lid_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.47;
    ctx2d.fillStyle = pal.caseMetal;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.trimMetal;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.90, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.trimMetal;
    ctx2d.lineWidth = 4;
    for (let r = 0; r < 16; r++) {
      const a = (r / 16) * Math.PI * 2;
      const rIn = r % 2 === 0 ? rad * 0.24 : rad * 0.40;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.80, cy + Math.sin(a) * rad * 0.80);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = pal.enamel;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.26, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.darkMetal;
    ctx2d.lineWidth = 4;
    ctx2d.stroke();

    ctx2d.fillStyle = pal.darkMetal;
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('XII', cx, cy, 80);
  }, {
    size: 256,
    clipCircle: true,
    roughness: 0.30,
    metalness: 0.42
  });

  mountSurfaceDecal('watch_lid_crest_decal', lidCrestBoss, matCrestDecal, [rCrest * 1.78, rCrest * 1.78], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 8. Pendant Stem, Articulated Winding Crown (+X, 3 o'clock) & Bow Ring
  const stemGeo = makeLatheProfile([
    [0, 0],
    [0.056 * S, 0],
    [0.048 * S, 0.032 * S],
    [0.034 * S, 0.068 * S],
    [0.046 * S, 0.105 * S],
    [0.032 * S, 0.130 * S],
    [0, 0.130 * S]
  ], 16);
  const pendantStem = markNamedPart(makeMesh('watch_pendant_stem', stemGeo, matCase));
  pendantStem.rotation.z = -Math.PI / 2;
  pendantStem.position.set(L.rCase - 0.024 * S, L.caseMidY, 0);
  animGroup.add(pendantStem);
  stemGeo.dispose();

  const crownPivot = markNamedPart(mountPivotAtLocal('crown_pivot', animGroup, [L.crownX, L.caseMidY, 0], {
    role: 'crown_wind',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(16, L.rCrown, L.rCrown * 0.84, 0.56),
    0.052 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }
  ));
  const crownMesh = makeMesh('watch_winding_crown', crownGeo, matTrim);
  crownMesh.position.set(0.012 * S, 0, 0);
  crownPivot.add(crownMesh);
  crownGeo.dispose();

  const crownTipGeo = makeLatheProfile([
    [0, 0],
    [L.rCrown * 0.62, 0],
    [L.rCrown * 0.52, 0.018 * S],
    [0, 0.026 * S]
  ], 16);
  const crownTip = makeMesh('watch_crown_cap', crownTipGeo, matCase);
  crownTip.rotation.z = -Math.PI / 2;
  crownTip.position.set(0.036 * S, 0, 0);
  crownPivot.add(crownTip);
  crownTipGeo.dispose();

  // Chunky Brass Bow Loop anchored around pendant neck
  const bowPts = [];
  const bowSegs = 20;
  for (let i = 0; i < bowSegs; i++) {
    const a = (i / bowSegs) * Math.PI * 2;
    const bx = L.rCase + 0.092 * S + Math.cos(a) * 0.088 * S;
    const bz = Math.sin(a) * 0.118 * S;
    bowPts.push([bx, L.caseMidY, bz]);
  }
  const bowGeo = makeTaperedTube(bowPts, 0.016 * S, 24, 10, { closed: true, profile: 'round' });
  const bowMesh = markNamedPart(makeMesh('watch_bow_ring', bowGeo, matTrim));
  animGroup.add(bowMesh);
  bowGeo.dispose();

  // 9. Optional Draped Heavy Brass Fob Chain & Wax-Seal Medallion (hasFobChain)
  if (hasFobChain) {
    const linkGeo = new THREE.TorusGeometry(0.036 * S, 0.011 * S, 8, 14);
    const chainAnchors = [
      [L.rCase + 0.185 * S, L.caseMidY - 0.012 * S, 0.035 * S],
      [L.rCase + 0.225 * S, L.caseMidY * 0.72, 0.095 * S],
      [L.rCase + 0.248 * S, L.caseMidY * 0.44, 0.165 * S],
      [L.rCase + 0.242 * S, 0.028 * S, 0.240 * S],
      [L.rCase + 0.210 * S, 0.024 * S, 0.312 * S],
      [L.rCase + 0.158 * S, 0.024 * S, 0.376 * S],
      [L.rCase + 0.098 * S, 0.024 * S, 0.432 * S],
      [L.rCase + 0.042 * S, 0.024 * S, 0.492 * S]
    ];
    for (let i = 0; i < chainAnchors.length; i++) {
      const p = chainAnchors[i];
      const nextP = chainAnchors[Math.min(i + 1, chainAnchors.length - 1)];
      const yaw = Math.atan2(nextP[0] - p[0], nextP[2] - p[2]);
      const link = makeMesh(`watch_fob_link_${i + 1}`, linkGeo, i % 2 === 0 ? matTrim : matCase);
      link.position.set(p[0], p[1], p[2]);
      link.rotation.set(i % 2 === 0 ? Math.PI * 0.46 : 0.18, yaw, 0);
      animGroup.add(link);
    }
    linkGeo.dispose();

    // Ornate Fob Seal Charm resting cleanly on y = 0
    const fobX = L.rCase + 0.010 * S;
    const fobZ = 0.565 * S;
    const fobGeo = makeLatheProfile([
      [0, 0],
      [0.072 * S, 0],
      [0.078 * S, 0.016 * S],
      [0.068 * S, 0.032 * S],
      [0.050 * S, 0.036 * S],
      [0, 0.036 * S]
    ], 18);
    const fobCharm = markNamedPart(makeMesh('watch_fob_charm', fobGeo, matCase));
    fobCharm.position.set(fobX, 0, fobZ);
    animGroup.add(fobCharm);
    fobGeo.dispose();

    const fobGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    const fobGem = makeMesh('watch_fob_gem', fobGemGeo, matGem, false);
    fobGem.position.set(fobX, 0.038 * S, fobZ);
    fobGem.scale.set(1.1, 0.48, 1.1);
    animGroup.add(fobGem);
    fobGemGeo.dispose();

    const tBarGeo = makeLatheProfile([
      [0, -0.078 * S],
      [0.016 * S, -0.072 * S],
      [0.012 * S, -0.024 * S],
      [0.018 * S, 0],
      [0.012 * S, 0.024 * S],
      [0.016 * S, 0.072 * S],
      [0, 0.078 * S]
    ], 12);
    const tBar = makeMesh('watch_fob_tbar', tBarGeo, matTrim);
    tBar.rotation.z = Math.PI / 2;
    tBar.rotation.y = 0.35;
    tBar.position.set(fobX - 0.088 * S, 0.016 * S, fobZ - 0.042 * S);
    animGroup.add(tBar);
    tBarGeo.dispose();
  }

  // 10. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.dialTopY + 0.045 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidApexY + 0.014 * S, L.lidCenterZLocal], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([caseMesh, pendantStem, claspBody], {
    name: 'col_watch_case',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_watch_lid',
    type: 'box',
    parentNode: lidOffset,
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