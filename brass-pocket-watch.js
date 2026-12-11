// Asset: brass_pocket_watch | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Hinged Hunter-Case Pocket Watch | Plinth Cushion + Hollow Lid + 3D Hands + Winding Crown + Fob Chain
// Rig: hinge_mechanism (lid_pivot, crown_pivot, hour/minute/second_hand_pivot)

export const meta = {
  id: 'brass_pocket_watch',
  name: 'Brass Hunter Pocket Watch',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_table', 'openable_lid', 'timepiece_hands', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'pocket_watch', 'clockwork', 'brass', 'timepiece', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the recessed dial face for status VFX or arcane timepiece effects',
    top_stack: 'Outer crown of the hinged hunter lid for resting small charms or seals'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'silver_chronometer', 'obsidian_astronomer']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.42,
      max: 0.64,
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
      default: 0.75,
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
      label: 'Antique Brass Hunter',
      values: { colorway: 'antique_brass', accentColor: '', caseDiameter: 0.52, hasFobChain: true, openAmount: 0.75, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Slim Chronometer',
      values: { colorway: 'silver_chronometer', accentColor: '', caseDiameter: 0.42, hasFobChain: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Master Timepiece',
      values: { colorway: 'antique_brass', accentColor: '#FF9E2C', caseDiameter: 0.64, hasFobChain: true, openAmount: 0.9, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminous Astronomer Dial',
      values: { colorway: 'obsidian_astronomer', accentColor: '#00E5FF', caseDiameter: 0.54, hasFobChain: true, openAmount: 0.85, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Half-Open Silver Locket',
      values: { colorway: 'silver_chronometer', accentColor: '#FF3B6B', caseDiameter: 0.58, hasFobChain: false, openAmount: 0.45, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_brass_compass',
    'steampunk_desk_lamp',
    'antique_magnifier_glass',
    'mechanical_metronome'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeCogPoints,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'silver_chronometer', 'obsidian_astronomer'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseDiameter = clamp(options.caseDiameter, 0.42, 0.64, 0.52);
  const hasFobChain = options.hasFobChain !== undefined ? Boolean(options.hasFobChain) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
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
    antique_brass: {
      caseMetal: '#D4A24C',
      trimMetal: '#9A6B2F',
      hands: '#1F3F72',
      wood: '#6E4726',
      velvet: '#6D1D2B',
      dialBg: '#FFF6E5',
      dialInk: '#241E18',
      jewel: '#FF3B6B',
      lume: '#FF9E2C'
    },
    silver_chronometer: {
      caseMetal: '#C6CFD8',
      trimMetal: '#8592A2',
      hands: '#1A3A6B',
      wood: '#4A3628',
      velvet: '#1E355C',
      dialBg: '#F4F7FA',
      dialInk: '#1D2530',
      jewel: '#2F6FD6',
      lume: '#00E5FF'
    },
    obsidian_astronomer: {
      caseMetal: '#3A414A',
      trimMetal: '#D4A24C',
      hands: '#E8BC5A',
      wood: '#332C28',
      velvet: '#1E4639',
      dialBg: '#1C2434',
      dialInk: '#EAE2CE',
      jewel: '#00E5FF',
      lume: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const jewelHex = resolveHex(accentColor, pal.jewel);
  const lumeHex = resolveHex(accentColor, pal.lume);

  const S = scaleVal;
  const rCase = caseDiameter * 0.5 * S;
  const rDial = rCase * 0.80;
  const rPlinth = rCase * 1.18;
  const footH = 0.022 * S;
  const plinthH = 0.046 * S;
  const cushionH = 0.024 * S;
  const caseBotY = footH + plinthH + cushionH - 0.010 * S;
  const caseThick = 0.078 * S;
  const caseRimY = caseBotY + caseThick;
  const caseMidY = caseBotY + caseThick * 0.52;
  const dialTopY = caseRimY - 0.014 * S;
  const crystalPeakH = 0.036 * S;
  const lidInnerH = 0.050 * S;
  const lidOuterH = 0.068 * S;
  const lidHingeY = caseRimY;
  const lidHingeZ = -rCase - 0.008 * S;
  const lidCenterZ = rCase + 0.008 * S;
  const rCrown = 0.032 * S;
  const crownX = rCase + 0.058 * S;
  const rBowTube = 0.0085 * S;
  const rChainTube = 0.0065 * S;
  const rPinion = 0.014 * S;

  const L = strictLayout({
    S, rCase, rDial, rPlinth, footH, plinthH, cushionH,
    caseBotY, caseThick, caseRimY, caseMidY, dialTopY,
    crystalPeakH, lidInnerH, lidOuterH, lidHingeY, lidHingeZ, lidCenterZ,
    rCrown, crownX, rBowTube, rChainTube, rPinion, hasFobChain
  });

  const matCase = makeMat('mat_watch_case', 'primary_surface', {
    color: pal.caseMetal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_watch_trim', 'metal_hardware', {
    color: pal.trimMetal,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matHands = makeMat('mat_watch_hands', 'metal_hardware', {
    color: pal.hands,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02
  });
  const matVelvet = makeMat('mat_cushion_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matDialPlate = makeMat('mat_dial_plate', 'secondary_trim', {
    color: pal.dialBg,
    roughness: 0.38,
    metalness: 0.04
  });
  const matGlass = makeMat('mat_watch_crystal', 'glass_clear', {
    color: '#CBE8F8',
    roughness: 0.08,
    metalness: 0.10,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matJewel = makeMat('mat_watch_jewel', 'emissive_core', {
    color: jewelHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: jewelHex,
    emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: jewelHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: jewelHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matLume = makeMat('mat_watch_lume', 'emissive_core', {
    color: lumeHex,
    roughness: 0.22,
    metalness: 0.08,
    emissive: lumeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: lumeHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: lumeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const jHex = rHex(applied.accentColor, p.jewel);
    const lHex = rHex(applied.accentColor, p.lume);
    if (matByName.mat_watch_case) matByName.mat_watch_case.color.set(p.caseMetal);
    if (matByName.mat_watch_trim) matByName.mat_watch_trim.color.set(p.trimMetal);
    if (matByName.mat_watch_hands) matByName.mat_watch_hands.color.set(p.hands);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
    if (matByName.mat_cushion_velvet) matByName.mat_cushion_velvet.color.set(p.velvet);
    if (matByName.mat_dial_plate) matByName.mat_dial_plate.color.set(p.dialBg);
    if (matByName.mat_watch_jewel) {
      matByName.mat_watch_jewel.color.set(jHex);
      setDayEmissive(matByName.mat_watch_jewel, jHex, 0.20);
      setNightEmissive(matByName.mat_watch_jewel, jHex, 1.35);
    }
    if (matByName.mat_watch_lume) {
      matByName.mat_watch_lume.color.set(lHex);
      setDayEmissive(matByName.mat_watch_lume, lHex, 0.12);
      setNightEmissive(matByName.mat_watch_lume, lHex, 1.45);
    }
  });

  // 1. Sculpted Octagonal Walnut Presentation Plinth & Velvet Cushion
  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
  }
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.008 * S, {
    axis: 'y',
    cornerRadius: 0.018 * S,
    bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('watch_plinth_base', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.028 * S, L.footH * 0.35],
    [0.022 * S, L.footH * 0.78],
    [0.026 * S, L.footH + 0.006 * S],
    [0, L.footH + 0.006 * S]
  ], lodSeg(12, 8)));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const foot = makeMesh(`plinth_foot_${i + 1}`, footGeo, matTrim);
    foot.position.set(Math.cos(a) * L.rPlinth * 0.76, 0, Math.sin(a) * L.rPlinth * 0.76);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const cushionGeo = makeLatheProfile([
    [0, 0],
    [L.rCase * 0.94, 0],
    [L.rCase * 1.00, L.cushionH * 0.45],
    [L.rCase * 0.94, L.cushionH * 0.92],
    [L.rCase * 0.76, L.cushionH],
    [L.rCase * 0.62, L.cushionH * 0.78],
    [0, L.cushionH * 0.74]
  ], lodSeg(24, 16));
  const cushionMesh = markNamedPart(makeMesh('watch_velvet_cushion', cushionGeo, matVelvet));
  cushionMesh.position.set(0, L.footH + L.plinthH - 0.004 * S, 0);
  animGroup.add(cushionMesh);
  cushionGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.028 * S, 0.012 * S, 0.003 * S, { segments: 2, smoothness: 2.6 }));
  const frontPlaque = makeMesh('plinth_front_plaque', plaqueGeo, matTrim);
  frontPlaque.position.set(0, L.footH + L.plinthH * 0.5, L.rPlinth * Math.cos(Math.PI / 8) + 0.002 * S);
  animGroup.add(frontPlaque);

  const rearPlaque = makeMesh('plinth_rear_plaque', plaqueGeo, matTrim);
  rearPlaque.position.set(0, L.footH + L.plinthH * 0.5, -L.rPlinth * Math.cos(Math.PI / 8) - 0.002 * S);
  animGroup.add(rearPlaque);
  plaqueGeo.dispose();

  // 2. Sculpted Watertight Lower Watch Case & Stepped Bezel
  const caseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCase * 0.68, 0],
    [L.rCase * 0.88, L.caseThick * 0.14],
    [L.rCase * 0.98, L.caseThick * 0.36],
    [L.rCase * 1.00, L.caseThick * 0.56],
    [L.rCase * 0.96, L.caseThick * 0.82],
    [L.rCase * 0.93, L.caseThick],
    [L.rDial * 1.03, L.caseThick],
    [L.rDial * 1.01, L.caseThick - 0.022 * S],
    [0, L.caseThick - 0.022 * S]
  ], lodSeg(28, 18)));
  const caseMesh = markNamedPart(makeMesh('watch_lower_case', caseGeo, matCase));
  caseMesh.position.set(0, L.caseBotY, 0);
  animGroup.add(caseMesh);
  caseGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rDial * 0.98, 0],
    [L.rCase * 0.95, 0],
    [L.rCase * 0.96, 0.012 * S],
    [L.rDial * 1.04, 0.016 * S],
    [L.rDial * 0.98, 0.010 * S],
    [L.rDial * 0.98, 0]
  ], lodSeg(28, 18)));
  const bezelMesh = markNamedPart(makeMesh('watch_inner_bezel', bezelGeo, matTrim));
  bezelMesh.position.set(0, L.caseRimY - 0.006 * S, 0);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const waistBandGeo = new THREE.TorusGeometry(L.rCase * 0.995, 0.0065 * S, 8, lodSeg(28, 18));
  const waistBand = makeMesh('watch_case_waist_bead', waistBandGeo, matTrim);
  waistBand.rotation.x = Math.PI / 2;
  waistBand.position.set(0, L.caseMidY, 0);
  animGroup.add(waistBand);
  waistBandGeo.dispose();

  // 3. Recessed Porcelain Dial, 512px Roman Decal, Exposed Escapement Cog & Hour Studs
  const dialGeo = makeLatheProfile([
    [0, 0],
    [L.rDial * 1.00, 0],
    [L.rDial * 1.00, 0.008 * S],
    [0, 0.008 * S]
  ], lodSeg(24, 16));
  const dialMesh = markNamedPart(makeMesh('watch_dial_plate', dialGeo, matDialPlate));
  dialMesh.position.set(0, L.dialTopY - 0.008 * S, 0);
  animGroup.add(dialMesh);
  dialGeo.dispose();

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
    ctx2d.arc(cx, cy, rad * 0.93, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.87, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let m = 0; m < 60; m++) {
      const ang = (m / 60) * Math.PI * 2 - Math.PI / 2;
      const isHour = m % 5 === 0;
      const r0 = rad * (isHour ? 0.84 : 0.87);
      const r1 = rad * 0.93;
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
      const ang = (i / 12) * Math.PI * 2 - Math.PI / 2;
      const nx = cx + Math.cos(ang) * rad * 0.70;
      const ny = cy + Math.sin(ang) * rad * 0.70;
      ctx2d.fillText(numerals[i], nx, ny, 64);
    }

    ctx2d.strokeStyle = pal.trimMetal;
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.48, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.dialInk;
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.fillText('CHRONOMETRE', cx, cy - rad * 0.26, 170);
    ctx2d.font = 'italic 16px Georgia, serif';
    ctx2d.fillText('OPENPOLY 1894', cx, cy - rad * 0.16, 140);

    const subY = cy + rad * 0.28;
    const subR = rad * 0.16;
    ctx2d.strokeStyle = pal.dialInk;
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, subY, subR, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let s = 0; s < 12; s++) {
      const sa = (s / 12) * Math.PI * 2;
      ctx2d.lineWidth = s % 3 === 0 ? 2.5 : 1.2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(sa) * subR * 0.74, subY + Math.sin(sa) * subR * 0.74);
      ctx2d.lineTo(cx + Math.cos(sa) * subR, subY + Math.sin(sa) * subR);
      ctx2d.stroke();
    }
  }, { width: 512, height: 512, roughness: 0.34, metalness: 0.06, clipCircle: true });

  mountSurfaceDecal('watch_dial_face_decal', dialMesh, matDialDecal, [L.rDial * 1.82, L.rDial * 1.82], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Exposed skeletonized escapement balance wheel near 6 o'clock
  const cogPts = makeCogPoints(10, L.rDial * 0.15, L.rDial * 0.115, 0.46);
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.006 * S, 0.0015 * S, { axis: 'y', bevelSegments: 1 }));
  const cogMesh = markNamedPart(makeMesh('watch_escapement_cog', cogGeo, matTrim));
  cogMesh.position.set(0, L.dialTopY + 0.005 * S, L.rDial * 0.28);
  animGroup.add(cogMesh);
  cogGeo.dispose();

  // 4 cardinal luminous pips at 12, 3, 6, 9 o'clock
  const pipGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0085 * S, 0.005 * S, 8);
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2;
    const pip = makeMesh(`watch_lume_pip_${i + 1}`, pipGeo, matLume, false);
    pip.position.set(Math.sin(ang) * L.rDial * 0.84, L.dialTopY + 0.005 * S, -Math.cos(ang) * L.rDial * 0.84);
    animGroup.add(pip);
  }
  pipGeo.dispose();

  // 4. Articulated 3D Sculpted Clock Hands (Classic 10:10 Watchmaker Pose in Offset Groups)
  const hourPivot = markNamedPart(mountPivotAtLocal('hour_hand_pivot', animGroup, [0, L.dialTopY + 0.011 * S, 0], {
    role: 'clock_hand_hour',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 0.0014, spinAxis: 'y' }
  }));
  const hourOffset = makeOffsetGroup(hourPivot, 'hour_hand_offset', { rot: [0, 0.92, 0] });
  const hourHandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.007 * S, 0.022 * S],
    [0.007 * S, 0.022 * S],
    [0.009 * S, -L.rDial * 0.36],
    [0.014 * S, -L.rDial * 0.44],
    [0, -L.rDial * 0.56],
    [-0.014 * S, -L.rDial * 0.44],
    [-0.009 * S, -L.rDial * 0.36]
  ], 0.004 * S, 0.001 * S, { axis: 'y', bevelSegments: 1 }));
  const hourHand = makeMesh('watch_hour_hand', hourHandGeo, matHands);
  hourOffset.add(hourHand);
  hourHandGeo.dispose();

  const hourTip = makeMesh('watch_hour_lume_tip', new THREE.BoxGeometry(0.006 * S, 0.003 * S, 0.022 * S), matLume, false);
  hourTip.position.set(0, 0.003 * S, -L.rDial * 0.42);
  hourOffset.add(hourTip);

  const minutePivot = markNamedPart(mountPivotAtLocal('minute_hand_pivot', animGroup, [0, L.dialTopY + 0.018 * S, 0], {
    role: 'clock_hand_minute',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 0.0167, spinAxis: 'y' }
  }));
  const minuteOffset = makeOffsetGroup(minutePivot, 'minute_hand_offset', { rot: [0, -1.04, 0] });
  const minuteHandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.0055 * S, 0.026 * S],
    [0.0055 * S, 0.026 * S],
    [0.007 * S, -L.rDial * 0.56],
    [0.011 * S, -L.rDial * 0.66],
    [0, -L.rDial * 0.78],
    [-0.011 * S, -L.rDial * 0.66],
    [-0.007 * S, -L.rDial * 0.56]
  ], 0.0038 * S, 0.001 * S, { axis: 'y', bevelSegments: 1 }));
  const minuteHand = makeMesh('watch_minute_hand', minuteHandGeo, matHands);
  minuteOffset.add(minuteHand);
  minuteHandGeo.dispose();

  const minuteTip = makeMesh('watch_minute_lume_tip', new THREE.BoxGeometry(0.005 * S, 0.003 * S, 0.026 * S), matLume, false);
  minuteTip.position.set(0, 0.003 * S, -L.rDial * 0.62);
  minuteOffset.add(minuteTip);

  const secondPivot = markNamedPart(mountPivotAtLocal('second_hand_pivot', animGroup, [0, L.dialTopY + 0.024 * S, 0], {
    role: 'clock_hand_second',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 1.0, spinAxis: 'y' }
  }));
  const secondOffset = makeOffsetGroup(secondPivot, 'second_hand_offset', { rot: [0, 2.52, 0] });
  const secondHandGeo = makeRoundedBox(0.004 * S, 0.0025 * S, L.rDial * 0.92, 0.001 * S, { segments: 1, smoothness: 2.2 });
  const secondHand = makeMesh('watch_second_hand', secondHandGeo, matTrim);
  secondHand.position.set(0, 0, -L.rDial * 0.30);
  secondOffset.add(secondHand);
  secondHandGeo.dispose();

  const pinionGeo = makeLatheProfile([
    [0, 0],
    [L.rPinion, 0],
    [L.rPinion * 0.86, 0.018 * S],
    [L.rPinion * 0.48, 0.024 * S],
    [0, 0.026 * S]
  ], lodSeg(14, 10));
  const pinionCap = makeMesh('watch_center_pinion', pinionGeo, matCase);
  pinionCap.position.set(0, L.dialTopY + 0.006 * S, 0);
  animGroup.add(pinionCap);
  pinionGeo.dispose();

  // 5. Domed Optical Crystal Glass
  const crystalGeo = makeLatheProfile([
    [0, L.crystalPeakH],
    [L.rDial * 0.36, L.crystalPeakH * 0.94],
    [L.rDial * 0.72, L.crystalPeakH * 0.72],
    [L.rDial * 0.94, L.crystalPeakH * 0.30],
    [L.rDial * 1.00, 0]
  ], lodSeg(24, 16));
  const crystalMesh = markNamedPart(makeMesh('watch_crystal_dome', crystalGeo, matGlass, false));
  crystalMesh.position.set(0, L.caseRimY, 0);
  animGroup.add(crystalMesh);
  crystalGeo.dispose();

  // 6. 3-Knuckle Rear Barrel Hinge (-Z) & Front Release Clasp (+Z)
  const knuckleGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.026 * S, 10);
  for (const [kIdx, kx] of [[1, -0.030 * S], [2, 0], [3, 0.030 * S]]) {
    const knuckle = makeMesh(`watch_hinge_knuckle_${kIdx}`, knuckleGeo, kIdx === 2 ? matCase : matTrim);
    knuckle.rotation.z = Math.PI / 2;
    knuckle.position.set(kx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const hingePin = makeMesh('watch_hinge_pin', new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.098 * S, 8), matHands);
  hingePin.rotation.z = Math.PI / 2;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);

  const claspHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.022 * S, 0.024 * S, 0.005 * S, { segments: 2, smoothness: 2.4 }));
  const claspHousing = markNamedPart(makeMesh('watch_front_clasp', claspHousingGeo, matTrim));
  claspHousing.position.set(0, L.caseRimY - 0.006 * S, L.rCase + 0.004 * S);
  animGroup.add(claspHousing);
  claspHousingGeo.dispose();

  const claspGem = makeMesh('watch_clasp_jewel', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0))), matJewel, false);
  claspGem.position.set(0, L.caseRimY - 0.004 * S, L.rCase + 0.016 * S);
  animGroup.add(claspGem);

  // 7. Articulated Hollow Hinged Hunter-Case Lid (lid_pivot at -Z rear rim, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.68, 0, 0] });

  const lidShellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.lidInnerH],
    [L.rCase * 0.42, L.lidInnerH * 0.92],
    [L.rCase * 0.78, L.lidInnerH * 0.62],
    [L.rCase * 0.90, 0.004 * S],
    [L.rCase * 0.97, 0],
    [L.rCase * 0.99, 0.012 * S],
    [L.rCase * 0.84, L.lidOuterH * 0.66],
    [L.rCase * 0.46, L.lidOuterH * 0.94],
    [0, L.lidOuterH]
  ], lodSeg(28, 18)));
  const lidShell = markNamedPart(makeMesh('watch_hunter_lid', lidShellGeo, matCase));
  lidShell.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(lidShell);
  lidShellGeo.dispose();

  const lidLip = makeMesh('watch_lid_rim_bead', new THREE.TorusGeometry(L.rCase * 0.975, 0.006 * S, 8, lodSeg(28, 18)), matTrim);
  lidLip.rotation.x = Math.PI / 2;
  lidLip.position.set(0, 0.006 * S, L.lidCenterZ);
  lidOffset.add(lidLip);

  const lidThumbTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.012 * S, 0.022 * S, 0.004 * S, { segments: 1, smoothness: 2.6 }));
  const lidThumbTab = makeMesh('watch_lid_thumb_tab', lidThumbTabGeo, matTrim);
  lidThumbTab.position.set(0, 0.008 * S, L.lidCenterZ + L.rCase + 0.006 * S);
  lidOffset.add(lidThumbTab);
  lidThumbTabGeo.dispose();

  // Outer Lid Engraved Guilloche Medallion Plate
  const outerMedallionGeo = makeLatheProfile([
    [0, 0],
    [L.rCase * 0.46, 0],
    [L.rCase * 0.44, 0.008 * S],
    [0, 0.008 * S]
  ], lodSeg(20, 14));
  const outerMedallion = makeMesh('watch_lid_outer_medallion', outerMedallionGeo, matTrim);
  outerMedallion.position.set(0, L.lidOuterH - 0.004 * S, L.lidCenterZ);
  lidOffset.add(outerMedallion);
  outerMedallionGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_watch_lid_crest', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = pal.trimMetal;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.caseMetal;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let r = 0; r < 16; r++) {
      const a = (r / 16) * Math.PI * 2;
      ctx2d.lineWidth = r % 2 === 0 ? 4 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.24, cy + Math.sin(a) * rad * 0.24);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.82, cy + Math.sin(a) * rad * 0.82);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = pal.caseMetal;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.28, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.dialInk;
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OP', cx, cy, 72);
  }, { width: 256, height: 256, roughness: 0.28, metalness: 0.45, clipCircle: true });

  mountSurfaceDecal('watch_lid_outer_decal', outerMedallion, matCrestDecal, [L.rCase * 0.78, L.rCase * 0.78], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Inner Lid Maker's Hallmark Plate
  const innerPlateGeo = makeLatheProfile([
    [0, 0],
    [L.rCase * 0.42, 0],
    [L.rCase * 0.42, 0.006 * S],
    [0, 0.006 * S]
  ], lodSeg(20, 14));
  const innerPlate = makeMesh('watch_lid_inner_hallmark', innerPlateGeo, matTrim);
  innerPlate.position.set(0, L.lidInnerH - 0.008 * S, L.lidCenterZ);
  lidOffset.add(innerPlate);
  innerPlateGeo.dispose();

  const matInnerDecal = makeCanvasDecal('mat_watch_inner_hallmark', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = pal.caseMetal;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.dialInk;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.dialInk;
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('17 JEWELS', cx, cy - 22, 160);
    ctx2d.font = 'italic 18px Georgia, serif';
    ctx2d.fillText('PRECISION', cx, cy + 8, 150);
    ctx2d.font = 'bold 16px Georgia, serif';
    ctx2d.fillText('NO. 1894', cx, cy + 36, 130);
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.40, clipCircle: true });

  mountSurfaceDecal('watch_lid_inner_decal', innerPlate, matInnerDecal, [L.rCase * 0.74, L.rCase * 0.74], {
    face: '-y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 8. Pendant Neck, Articulated Winding Crown (+X 3 o'clock) & Oval Bow Ring
  const neckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.022 * S, 0.018 * S],
    [0.018 * S, 0.036 * S],
    [0.024 * S, 0.048 * S],
    [0, 0.048 * S]
  ], lodSeg(14, 10)));
  const pendantNeck = markNamedPart(makeMesh('watch_pendant_neck', neckGeo, matTrim));
  pendantNeck.rotation.z = -Math.PI * 0.5;
  pendantNeck.position.set(L.rCase - 0.012 * S, L.caseMidY, 0);
  animGroup.add(pendantNeck);
  neckGeo.dispose();

  const crownPivot = markNamedPart(mountPivotAtLocal('crown_pivot', animGroup, [L.crownX, L.caseMidY, 0], {
    role: 'winding_crown',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.018 * S],
    [L.rCrown * 0.76, -0.018 * S],
    [L.rCrown, -0.008 * S],
    [L.rCrown, 0.012 * S],
    [L.rCrown * 0.74, 0.022 * S],
    [0, 0.024 * S]
  ], lodSeg(16, 12)));
  const crownMesh = makeMesh('watch_winding_crown', crownGeo, matCase);
  crownMesh.rotation.z = -Math.PI * 0.5;
  crownPivot.add(crownMesh);
  crownGeo.dispose();

  const ribGeo = new THREE.BoxGeometry(0.022 * S, 0.006 * S, 0.006 * S);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const rib = makeMesh(`watch_crown_flute_${i + 1}`, ribGeo, matTrim);
    rib.position.set(0.002 * S, Math.cos(a) * L.rCrown * 0.96, Math.sin(a) * L.rCrown * 0.96);
    rib.rotation.x = a;
    crownPivot.add(rib);
  }
  ribGeo.dispose();

  const crownJewel = makeMesh('watch_crown_jewel', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0))), matJewel, false);
  crownJewel.position.set(0.024 * S, 0, 0);
  crownPivot.add(crownJewel);

  const bowPts = [];
  const bowSegs = 14;
  for (let i = 0; i < bowSegs; i++) {
    const a = (i / bowSegs) * Math.PI * 2;
    bowPts.push([
      L.rCase + 0.056 * S + Math.cos(a) * 0.048 * S,
      L.caseMidY,
      Math.sin(a) * 0.058 * S
    ]);
  }
  const bowGeo = makeTaperedTube(bowPts, L.rBowTube, { tubularSeg: 24, radialSeg: 8, closed: true });
  const bowMesh = markNamedPart(makeMesh('watch_bow_ring', bowGeo, matCase));
  animGroup.add(bowMesh);
  bowGeo.dispose();

  // 9. Optional Articulated Brass Fob Chain, T-Bar & Wax-Seal Charm (hasFobChain)
  if (L.hasFobChain) {
    const linkGeo = new THREE.TorusGeometry(0.018 * S, L.rChainTube, 6, 12);
    const linkCurve = [
      [L.rCase + 0.105 * S, L.caseMidY - 0.006 * S, 0.018 * S],
      [L.rCase + 0.128 * S, L.caseMidY - 0.030 * S, 0.042 * S],
      [L.rCase + 0.145 * S, L.caseMidY - 0.058 * S, 0.072 * S],
      [L.rCase + 0.155 * S, L.caseMidY - 0.082 * S, 0.106 * S],
      [L.rCase + 0.158 * S, 0.020 * S, 0.142 * S],
      [L.rCase + 0.152 * S, 0.014 * S, 0.178 * S],
      [L.rCase + 0.136 * S, 0.014 * S, 0.212 * S],
      [L.rCase + 0.112 * S, 0.014 * S, 0.242 * S],
      [L.rCase + 0.082 * S, 0.014 * S, 0.264 * S],
      [L.rCase + 0.048 * S, 0.014 * S, 0.278 * S]
    ];
    for (let i = 0; i < linkCurve.length; i++) {
      const [lx, ly, lz] = linkCurve[i];
      const link = makeMesh(`fob_chain_link_${i + 1}`, linkGeo, i % 2 === 0 ? matCase : matTrim);
      link.position.set(lx, Math.max(0.014 * S, ly), lz);
      if (i % 2 === 0) {
        link.rotation.set(Math.PI * 0.5, 0, i * 0.18);
      } else {
        link.rotation.set(0.28, 0.52 + i * 0.12, 0.15);
      }
      animGroup.add(link);
    }
    linkGeo.dispose();

    const tBarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.048 * S],
      [0.009 * S, -0.046 * S],
      [0.006 * S, -0.036 * S],
      [0.007 * S, 0],
      [0.006 * S, 0.036 * S],
      [0.009 * S, 0.046 * S],
      [0, 0.048 * S]
    ], lodSeg(10, 8)));
    const tBar = markNamedPart(makeMesh('fob_t_bar', tBarGeo, matTrim));
    tBar.rotation.z = Math.PI * 0.5;
    tBar.rotation.y = 0.42;
    tBar.position.set(L.rCase + 0.012 * S, 0.012 * S, 0.292 * S);
    animGroup.add(tBar);
    tBarGeo.dispose();

    const charmGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.026 * S, 0],
      [0.029 * S, 0.012 * S],
      [0.022 * S, 0.028 * S],
      [0.012 * S, 0.036 * S],
      [0, 0.040 * S]
    ], lodSeg(14, 10)));
    const fobCharm = markNamedPart(makeMesh('fob_seal_charm', charmGeo, matCase));
    fobCharm.position.set(L.rCase + 0.056 * S, 0.002 * S, 0.312 * S);
    animGroup.add(fobCharm);
    charmGeo.dispose();

    const charmGem = makeMesh('fob_charm_jewel', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0))), matJewel, false);
    charmGem.position.set(L.rCase + 0.056 * S, 0.044 * S, 0.312 * S);
    animGroup.add(charmGem);
  }

  // 10. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.dialTopY + 0.028 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidOuterH, L.lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_pocket_watch_body',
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