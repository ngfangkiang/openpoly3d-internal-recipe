// Asset: vintage_pocket_watch | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'vintage_pocket_watch',
  name: 'Vintage Pocket Watch',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'inspectable_dial', 'customizable_colorway'],
  sceneTags: ['pocket_watch', 'clock', 'retro', 'vintage', 'brass', 'timepiece', 'horology', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the recessed dial cavity for status effects or tiny charms',
    top_stack: 'Top center of the hunter lid for stacking small props when closed'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_brass',
      options: ['royal_brass', 'sterling_silver', 'obsidian_chrono']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.40,
      min: 0.32,
      max: 0.50,
      step: 0.02
    },
    hasFobChain: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Heirloom Brass Open',
      values: { colorway: 'royal_brass', accentColor: '', caseDiameter: 0.40, hasFobChain: true, openAmount: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Silver Pocket',
      values: { colorway: 'sterling_silver', accentColor: '', caseDiameter: 0.32, hasFobChain: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Master Chronometer',
      values: { colorway: 'royal_brass', accentColor: '#FF9E2C', caseDiameter: 0.50, hasFobChain: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminous Obsidian Chrono',
      values: { colorway: 'obsidian_chrono', accentColor: '#00E5FF', caseDiameter: 0.42, hasFobChain: true, openAmount: 0.70, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Chainless Dress Watch',
      values: { colorway: 'sterling_silver', accentColor: '#FF3B6B', caseDiameter: 0.44, hasFobChain: false, openAmount: 0.45, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'brass_magnifying_glass',
    'vintage_rotary_telephone',
    'antique_desk_compass',
    'velvet_watch_display_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeCogPoints, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_brass', 'sterling_silver', 'obsidian_chrono'], 'royal_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseDiameter = clamp(options.caseDiameter, 0.32, 0.50, 0.40);
  const hasFobChain = options.hasFobChain !== undefined ? Boolean(options.hasFobChain) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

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
    royal_brass:     { body: '#D4A24C', trim: '#9C6B32', steel: '#263B59', velvet: '#6B2230', dialBg: '#FFF6E5', dialInk: '#2B2118', lume: '#FF9E2C' },
    sterling_silver: { body: '#C4CED8', trim: '#7A8694', steel: '#1E3A68', velvet: '#24344D', dialBg: '#F4F7FA', dialInk: '#1F2630', lume: '#00E5FF' },
    obsidian_chrono: { body: '#3A414A', trim: '#D4A24C', steel: '#D8E2EC', velvet: '#2A2332', dialBg: '#1C222B', dialInk: '#E8DFC8', lume: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_brass;
  const lumeHex = resolveHex(accentColor, pal.lume);

  const S = scaleVal;
  const rCase = caseDiameter * 0.5 * S;
  const rFoot = rCase * 0.62;
  const rBezelOut = rCase * 0.95;
  const rDial = rCase * 0.80;
  const rCrest = rCase * 0.46;
  const caseH = 0.088 * S;
  const caseMidY = caseH * 0.48;
  const yDialFloor = caseH * 0.50;
  const dialPlateH = 0.008 * S;
  const yDialTop = yDialFloor + dialPlateH;
  const lidHingeY = caseH + 0.004 * S;
  const lidDomeH = 0.044 * S;
  const lidWallT = 0.010 * S;
  const stemLen = 0.046 * S;
  const rStem = 0.022 * S;
  const rCrown = 0.030 * S;
  const crownLen = 0.028 * S;
  const rBow = 0.046 * S;
  const rBowTube = 0.0075 * S;

  const L = strictLayout({
    S, rCase, rFoot, rBezelOut, rDial, rCrest, caseH, caseMidY,
    yDialFloor, dialPlateH, yDialTop, lidHingeY, lidDomeH, lidWallT,
    stemLen, rStem, rCrown, crownLen, rBow, rBowTube, hasFobChain
  });

  const matCase = makeMat('mat_watch_case', 'primary_surface', {
    color: pal.body, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_watch_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86,
    weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_watch_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matVelvet = makeMat('mat_watch_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matCrystal = makeMat('mat_watch_crystal', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.24, depthWrite: false
  });
  const matLume = makeMat('mat_watch_lume', 'emissive_core', {
    color: lumeHex, roughness: 0.14, metalness: 0.16,
    emissive: lumeHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: lumeHex, dayEmissiveIntensity: 0.20,
    nightEmissive: lumeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_watch_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.48;
    ctx2d.fillStyle = pal.dialBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.dialInk;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.94, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 60; i++) {
      const ang = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
      const isHour = i % 5 === 0;
      const r0 = rad * (isHour ? 0.84 : 0.88);
      const r1 = rad * 0.94;
      ctx2d.strokeStyle = isHour ? pal.dialInk : pal.trim;
      ctx2d.lineWidth = isHour ? 4.5 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
      ctx2d.stroke();
    }

    const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    ctx2d.fillStyle = pal.dialInk;
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
      const nr = rad * 0.70;
      ctx2d.fillText(numerals[i], cx + Math.cos(ang) * nr, cy + Math.sin(ang) * nr, 62);
    }

    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.52, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.dialInk;
    ctx2d.font = 'bold 18px Georgia, serif';
    ctx2d.fillText('CHRONOMETRE', cx, cy - rad * 0.28, rad * 0.85);
    ctx2d.font = '14px Georgia, serif';
    ctx2d.fillText('1892 · GENEVE', cx, cy - rad * 0.17, rad * 0.70);

    const subY = cy + rad * 0.30;
    const subR = rad * 0.18;
    ctx2d.strokeStyle = pal.dialInk;
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, subY, subR, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let s = 0; s < 12; s++) {
      const sa = (s / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(sa) * subR * 0.76, subY + Math.sin(sa) * subR * 0.76);
      ctx2d.lineTo(cx + Math.cos(sa) * subR, subY + Math.sin(sa) * subR);
      ctx2d.stroke();
    }
  }, {
    size: 512,
    clipCircle: true,
    roughness: 0.44,
    metalness: 0.04,
    dayEmissive: pal.dialBg,
    dayEmissiveIntensity: 0.0,
    nightEmissive: lumeHex,
    nightEmissiveIntensity: 0.32,
    nightUseAccent: true
  });

  const matCrestDecal = makeCanvasDecal('mat_watch_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.47;
    ctx2d.fillStyle = pal.body;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.90, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 3;
    for (let i = 0; i < 24; i++) {
      const ang = (i / 24) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * rad * 0.34, cy + Math.sin(ang) * rad * 0.34);
      ctx2d.lineTo(cx + Math.cos(ang) * rad * 0.84, cy + Math.sin(ang) * rad * 0.84);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = pal.trim;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.34, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.25, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('R', cx, cy + 2, rad * 0.42);
  }, {
    size: 512,
    clipCircle: true,
    roughness: 0.34,
    metalness: 0.42
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
    const lHex = rHex(applied.accentColor, p.lume);
    if (matByName.mat_watch_case) matByName.mat_watch_case.color.set(p.body);
    if (matByName.mat_watch_trim) matByName.mat_watch_trim.color.set(p.trim);
    if (matByName.mat_watch_steel) matByName.mat_watch_steel.color.set(p.steel);
    if (matByName.mat_watch_velvet) matByName.mat_watch_velvet.color.set(p.velvet);
    if (matByName.mat_watch_lume) {
      matByName.mat_watch_lume.color.set(lHex);
      setDayEmissive(matByName.mat_watch_lume, lHex, 0.20);
      setNightEmissive(matByName.mat_watch_lume, lHex, 1.45);
    }
    if (matByName.mat_watch_dial_decal) {
      setDayEmissive(matByName.mat_watch_dial_decal, p.dialBg, 0.0);
      setNightEmissive(matByName.mat_watch_dial_decal, lHex, 0.32);
    }
  });

  const radialSeg = lodSeg(32, 18);

  const caseProfile = [
    [0, 0.006 * S],
    [L.rFoot, 0.006 * S],
    [L.rCase * 0.84, 0.016 * S],
    [L.rCase * 0.96, 0.032 * S],
    [L.rCase, L.caseMidY],
    [L.rCase * 0.99, L.caseH * 0.78],
    [L.rBezelOut, L.caseH],
    [L.rDial, L.caseH],
    [L.rDial, L.yDialFloor],
    [0, L.yDialFloor]
  ];
  const caseGeo = bakeConvexEdgeHighlight(makeLatheProfile(caseProfile, radialSeg));
  const caseMesh = markNamedPart(makeMesh('watch_case_body', caseGeo, matCase));
  animGroup.add(caseMesh);
  caseGeo.dispose();

  const padProfile = [
    [0, 0],
    [L.rFoot * 0.94, 0],
    [L.rFoot * 0.98, 0.008 * S],
    [0, 0.008 * S]
  ];
  const padGeo = makeLatheProfile(padProfile, lodSeg(24, 14));
  const padMesh = markNamedPart(makeMesh('watch_caseback_pad', padGeo, matVelvet));
  animGroup.add(padMesh);
  padGeo.dispose();

  const waistBandGeo = new THREE.TorusGeometry(L.rCase * 1.002, 0.0065 * S, 8, radialSeg);
  waistBandGeo.rotateX(Math.PI * 0.5);
  const waistBand = makeMesh('watch_caseband_rib', waistBandGeo, matTrim);
  waistBand.position.set(0, L.caseMidY, 0);
  animGroup.add(waistBand);
  waistBandGeo.dispose();

  const bezelGeo = new THREE.TorusGeometry((L.rBezelOut + L.rDial) * 0.5, (L.rBezelOut - L.rDial) * 0.42, 10, radialSeg);
  bezelGeo.rotateX(Math.PI * 0.5);
  const bezelMesh = markNamedPart(makeMesh('watch_bezel_ring', bezelGeo, matTrim));
  bezelMesh.position.set(0, L.caseH, 0);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const dialPlateGeo = makeLatheProfile([
    [0, 0],
    [L.rDial * 0.99, 0],
    [L.rDial * 0.99, L.dialPlateH],
    [0, L.dialPlateH]
  ], radialSeg);
  const dialPlate = markNamedPart(makeMesh('watch_dial_plate', dialPlateGeo, matVelvet));
  dialPlate.position.set(0, L.yDialFloor, 0);
  animGroup.add(dialPlate);
  dialPlateGeo.dispose();

  mountSurfaceDecal('watch_dial_face', dialPlate, matDialDecal, [L.rDial * 1.80, L.rDial * 1.80], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const pipGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2;
    const pip = makeMesh(`watch_lume_pip_${i + 1}`, pipGeo, matLume, false);
    pip.position.set(Math.sin(ang) * L.rDial * 0.85, L.yDialTop + 0.005 * S, -Math.cos(ang) * L.rDial * 0.85);
    animGroup.add(pip);
  }
  pipGeo.dispose();

  const handHourPivot = markNamedPart(mountPivotAtLocal('hand_hour_pivot', animGroup, [0, L.yDialTop + 0.011 * S, 0], {
    role: 'clock_hand_hour',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const handHourOffset = makeOffsetGroup(handHourPivot, 'hand_hour_offset', { rot: [0, 0.98, 0] });
  const hourPts = [
    [-0.008 * S, -0.022 * S],
    [0.008 * S, -0.022 * S],
    [0.009 * S, L.rDial * 0.34],
    [0.016 * S, L.rDial * 0.42],
    [0, L.rDial * 0.56],
    [-0.016 * S, L.rDial * 0.42],
    [-0.009 * S, L.rDial * 0.34]
  ];
  const hourGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hourPts, 0.004 * S, 0.0012 * S, { axis: 'y', bevelSegments: 1 }));
  const hourMesh = markNamedPart(makeMesh('watch_hand_hour', hourGeo, matSteel));
  handHourOffset.add(hourMesh);
  hourGeo.dispose();

  const handMinutePivot = markNamedPart(mountPivotAtLocal('hand_minute_pivot', animGroup, [0, L.yDialTop + 0.018 * S, 0], {
    role: 'clock_hand_minute',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const handMinuteOffset = makeOffsetGroup(handMinutePivot, 'hand_minute_offset', { rot: [0, -1.02, 0] });
  const minPts = [
    [-0.006 * S, -0.026 * S],
    [0.006 * S, -0.026 * S],
    [0.0065 * S, L.rDial * 0.56],
    [0.012 * S, L.rDial * 0.64],
    [0, L.rDial * 0.78],
    [-0.012 * S, L.rDial * 0.64],
    [-0.0065 * S, L.rDial * 0.56]
  ];
  const minGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(minPts, 0.0036 * S, 0.001 * S, { axis: 'y', bevelSegments: 1 }));
  const minMesh = markNamedPart(makeMesh('watch_hand_minute', minGeo, matSteel));
  handMinuteOffset.add(minMesh);
  minGeo.dispose();

  const subSecGeo = makeBeveledExtrude(
    [[-0.0028 * S, -0.010 * S], [0.0028 * S, -0.010 * S], [0, L.rDial * 0.14]],
    0.0024 * S, 0.0006 * S, { axis: 'y', bevelSegments: 1 }
  );
  const subSecHand = makeMesh('watch_hand_subsecond', subSecGeo, matTrim);
  subSecHand.position.set(0, L.yDialTop + 0.008 * S, L.rDial * 0.30);
  subSecHand.rotation.y = 0.65;
  animGroup.add(subSecHand);
  subSecGeo.dispose();

  const pinionGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.013 * S, 0.016 * S],
    [0.008 * S, 0.024 * S],
    [0, 0.026 * S]
  ], 14);
  const pinionMesh = markNamedPart(makeMesh('watch_center_pinion', pinionGeo, matCase));
  pinionMesh.position.set(0, L.yDialTop, 0);
  animGroup.add(pinionMesh);
  pinionGeo.dispose();

  const crystalPts = [];
  const cSteps = 8;
  for (let i = 0; i <= cSteps; i++) {
    const t = i / cSteps;
    const rad = L.rDial * 0.97 * (1 - t);
    const hVal = L.caseH - 0.002 * S + Math.sin(t * Math.PI * 0.5) * 0.018 * S;
    crystalPts.push([rad, hVal]);
  }
  crystalPts.unshift([L.rDial * 0.97, L.caseH - 0.008 * S]);
  const crystalGeo = makeLatheProfile(crystalPts, radialSeg);
  const crystalMesh = markNamedPart(makeMesh('watch_crystal_dome', crystalGeo, matCrystal, false));
  animGroup.add(crystalMesh);
  crystalGeo.dispose();

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.072 * S, 12);
  hingeBarrelGeo.rotateZ(Math.PI * 0.5);
  const hingeBarrel = markNamedPart(makeMesh('watch_hinge_barrel', hingeBarrelGeo, matTrim));
  hingeBarrel.position.set(0, L.lidHingeY, -L.rCase - 0.002 * S);
  animGroup.add(hingeBarrel);
  hingeBarrelGeo.dispose();

  const hingeLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.030 * S, 0.005 * S, 2, 2.5));
  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const lug = makeMesh(`watch_hinge_lug_${sideTag}`, hingeLugGeo, matCase);
    lug.position.set(sx * 0.026 * S, L.lidHingeY - 0.008 * S, -L.rCase + 0.008 * S);
    animGroup.add(lug);
  }
  hingeLugGeo.dispose();

  const latchBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.028 * S, 0.007 * S, 2, 2.4));
  const latchHousing = markNamedPart(makeMesh('watch_latch_housing', latchBoxGeo, matTrim));
  latchHousing.position.set(0, L.caseH - 0.016 * S, L.rCase + 0.004 * S);
  animGroup.add(latchHousing);
  latchBoxGeo.dispose();

  const latchGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
  const latchGem = markNamedPart(makeMesh('watch_latch_gem', latchGemGeo, matLume, false));
  latchGem.position.set(0, L.caseH - 0.015 * S, L.rCase + 0.019 * S);
  animGroup.add(latchGem);
  latchGemGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, -L.rCase], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.72, 0, 0] });

  const lidProfile = [];
  const dSteps = 10;
  for (let i = 0; i <= dSteps; i++) {
    const t = i / dSteps;
    const rad = t * (L.rBezelOut - L.lidWallT);
    const yIn = (L.lidDomeH - L.lidWallT) * Math.cos(t * Math.PI * 0.46) + 0.004 * S;
    lidProfile.push([rad, yIn]);
  }
  lidProfile.push([L.rBezelOut - L.lidWallT, 0]);
  lidProfile.push([L.rCase * 0.99, 0]);
  lidProfile.push([L.rCase * 0.99, 0.010 * S]);
  for (let i = 0; i <= dSteps; i++) {
    const t = 1 - i / dSteps;
    const rad = t * (L.rCase * 0.98);
    const yOut = L.lidDomeH * Math.cos(t * Math.PI * 0.45) + 0.006 * S;
    lidProfile.push([rad, Math.min(yOut, L.lidDomeH)]);
  }
  const lidGeo = bakeConvexEdgeHighlight(makeLatheProfile(lidProfile, radialSeg));
  const lidMesh = markNamedPart(makeMesh('watch_lid_dome', lidGeo, matCase));
  lidMesh.position.set(0, 0, L.rCase);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRimGeo = new THREE.TorusGeometry(L.rCase * 0.985, 0.0075 * S, 8, radialSeg);
  lidRimGeo.rotateX(Math.PI * 0.5);
  const lidRim = makeMesh('watch_lid_rim', lidRimGeo, matTrim);
  lidRim.position.set(0, 0.008 * S, L.rCase);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const lidInnerRingGeo = new THREE.TorusGeometry(L.rDial * 0.92, 0.005 * S, 8, radialSeg);
  lidInnerRingGeo.rotateX(Math.PI * 0.5);
  const lidInnerRing = makeMesh('watch_lid_inner_trim', lidInnerRingGeo, matTrim);
  lidInnerRing.position.set(0, 0.010 * S, L.rCase);
  lidOffset.add(lidInnerRing);
  lidInnerRingGeo.dispose();

  const medallionGeo = makeLatheProfile([
    [0, 0],
    [L.rCrest, 0],
    [L.rCrest * 0.96, 0.008 * S],
    [0, 0.008 * S]
  ], lodSeg(24, 14));
  const medallionMesh = markNamedPart(makeMesh('watch_lid_medallion', medallionGeo, matTrim));
  medallionMesh.position.set(0, L.lidDomeH - 0.003 * S, L.rCase);
  lidOffset.add(medallionMesh);
  medallionGeo.dispose();

  mountSurfaceDecal('watch_lid_crest', medallionMesh, matCrestDecal, [L.rCrest * 1.78, L.rCrest * 1.78], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: lidOffset
  });

  const claspLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.018 * S, 0.024 * S, 0.005 * S, 2, 2.4));
  const claspLip = markNamedPart(makeMesh('watch_lid_clasp', claspLipGeo, matTrim));
  claspLip.position.set(0, 0.010 * S, L.rCase * 2.0 + 0.005 * S);
  lidOffset.add(claspLip);
  claspLipGeo.dispose();

  const stemProfile = [
    [0, 0],
    [L.rStem * 1.25, 0],
    [L.rStem * 1.12, L.stemLen * 0.35],
    [L.rStem * 0.84, L.stemLen * 0.65],
    [L.rStem * 1.05, L.stemLen * 0.85],
    [L.rStem * 0.90, L.stemLen],
    [0, L.stemLen]
  ];
  const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile(stemProfile, 16));
  stemGeo.rotateZ(-Math.PI * 0.5);
  const stemMesh = markNamedPart(makeMesh('watch_stem_neck', stemGeo, matCase));
  stemMesh.position.set(L.rCase - 0.016 * S, L.caseMidY, 0);
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const crownPivot = markNamedPart(mountPivotAtLocal('crown_pivot', animGroup, [L.rCase - 0.016 * S + L.stemLen + L.crownLen * 0.45, L.caseMidY, 0], {
    role: 'winding_crown',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const crownPts = makeCogPoints(12, L.rCrown, L.rCrown * 0.84, 0.46);
  const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, L.crownLen, 0.004 * S, {
    axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2
  }));
  const crownMesh = markNamedPart(makeMesh('watch_crown_wheel', crownGeo, matTrim));
  crownPivot.add(crownMesh);
  crownGeo.dispose();

  const crownCapGeo = makeLatheProfile([
    [0, 0],
    [L.rCrown * 0.72, 0],
    [L.rCrown * 0.56, 0.009 * S],
    [0, 0.012 * S]
  ], 14);
  crownCapGeo.rotateZ(-Math.PI * 0.5);
  const crownCap = makeMesh('watch_crown_cap', crownCapGeo, matCase);
  crownCap.position.set(L.crownLen * 0.42, 0, 0);
  crownPivot.add(crownCap);
  crownCapGeo.dispose();

  const bowPts = [];
  const bowN = 18;
  for (let i = 0; i <= bowN; i++) {
    const a = -Math.PI * 0.82 + (i / bowN) * Math.PI * 1.64;
    bowPts.push([
      L.rCase + L.stemLen * 0.62 + Math.cos(a) * L.rBow,
      L.caseMidY,
      Math.sin(a) * L.rBow * 1.12
    ]);
  }
  const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube(bowPts, L.rBowTube, { tubularSeg: 22, radialSeg: 10, capEnds: true }));
  const bowMesh = markNamedPart(makeMesh('watch_bow_ring', bowGeo, matCase));
  animGroup.add(bowMesh);
  bowGeo.dispose();

  const bowPinGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const [pTag, sz] of [['f', 1], ['b', -1]]) {
    const pin = makeMesh(`watch_bow_pin_${pTag}`, bowPinGeo, matTrim);
    pin.position.set(L.rCase + L.stemLen * 0.24, L.caseMidY, sz * L.rStem * 0.96);
    animGroup.add(pin);
  }
  bowPinGeo.dispose();

  if (L.hasFobChain) {
    const linkOuterX = 0.022 * S;
    const linkOuterZ = 0.013 * S;
    const rLinkTube = 0.0046 * S;
    const linkPts = [];
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      linkPts.push([Math.cos(a) * linkOuterX, 0, Math.sin(a) * linkOuterZ]);
    }
    const linkGeo = bakeConvexEdgeHighlight(makeTaperedTube(linkPts, rLinkTube, { closed: true, tubularSeg: 14, radialSeg: 7 }));

    const chainAnchors = [
      [L.rCase + L.stemLen * 0.62 + L.rBow + 0.010 * S, L.caseMidY * 0.78, 0.010 * S, 0.28, -0.45],
      [L.rCase + L.stemLen * 0.62 + L.rBow + 0.036 * S, L.caseMidY * 0.42, 0.036 * S, -0.35, -0.78],
      [L.rCase + L.stemLen * 0.62 + L.rBow + 0.046 * S, rLinkTube * 2.1, 0.072 * S, 0.15, -1.22],
      [L.rCase + L.stemLen * 0.62 + L.rBow + 0.036 * S, rLinkTube * 1.4, 0.108 * S, 0.0, -1.78],
      [L.rCase + L.stemLen * 0.62 + L.rBow + 0.012 * S, rLinkTube * 1.9, 0.140 * S, 0.32, -2.18],
      [L.rCase + L.stemLen * 0.62 + L.rBow - 0.020 * S, rLinkTube * 1.4, 0.164 * S, 0.0, -2.55],
      [L.rCase + L.stemLen * 0.62 + L.rBow - 0.056 * S, rLinkTube * 1.9, 0.178 * S, 0.28, -2.85],
      [L.rCase + L.stemLen * 0.62 + L.rBow - 0.094 * S, rLinkTube * 1.4, 0.184 * S, 0.0, -3.02]
    ];

    for (let i = 0; i < chainAnchors.length; i++) {
      const [cx, cy, cz, rx, ry] = chainAnchors[i];
      const link = makeMesh(`watch_chain_link_${i + 1}`, linkGeo, i % 2 === 0 ? matCase : matTrim);
      link.position.set(cx, cy, cz);
      link.rotation.set(rx, ry, 0);
      animGroup.add(link);
    }
    linkGeo.dispose();

    const endX = L.rCase + L.stemLen * 0.62 + L.rBow - 0.128 * S;
    const endZ = 0.186 * S;
    const tBarGeo = makeLatheProfile([
      [0, -0.042 * S],
      [0.0085 * S, -0.040 * S],
      [0.0065 * S, -0.030 * S],
      [0.0075 * S, 0],
      [0.0065 * S, 0.030 * S],
      [0.0085 * S, 0.040 * S],
      [0, 0.042 * S]
    ], 12);
    tBarGeo.rotateX(Math.PI * 0.5);
    const tBar = markNamedPart(makeMesh('watch_fob_tbar', tBarGeo, matCase));
    tBar.position.set(endX, 0.009 * S, endZ);
    tBar.rotation.y = 0.35;
    animGroup.add(tBar);
    tBarGeo.dispose();

    const sealGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.016 * S, 0.044 * S, 0.006 * S, 2, 2.3));
    const sealMesh = markNamedPart(makeMesh('watch_fob_seal', sealGeo, matTrim));
    sealMesh.position.set(endX - 0.026 * S, 0.008 * S, endZ + 0.018 * S);
    sealMesh.rotation.y = 0.42;
    animGroup.add(sealMesh);
    sealGeo.dispose();

    const fobGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
    const fobGem = makeMesh('watch_fob_gem', fobGemGeo, matLume, false);
    fobGem.position.set(endX - 0.026 * S, 0.017 * S, endZ + 0.018 * S);
    animGroup.add(fobGem);
    fobGemGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.yDialTop + 0.020 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + 0.006 * S, L.rCase], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_watch_body',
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