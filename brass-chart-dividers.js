// Asset: brass_chart_dividers | Pack: science_edu | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'brass_chart_dividers',
  name: 'Brass Chart Dividers',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'precision_instrument', 'customizable_colorway'],
  sceneTags: ['nautical', 'cartography', 'brass', 'dividers', 'navigation', 'science', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above bow finial for floating telemetry callouts or museum placard tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'admiralty_brass',
      options: ['admiralty_brass', 'antique_bronze', 'silver_chronometer']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    legLength: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.62,
      max: 0.90,
      step: 0.04
    },
    spreadAngle: {
      type: 'number',
      group: 'state',
      default: 32,
      min: 18,
      max: 46,
      step: 4
    },
    hasGraduatedArc: {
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Admiralty Wing Dividers',
      values: { colorway: 'admiralty_brass', accentColor: '', legLength: 0.76, spreadAngle: 32, hasGraduatedArc: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Bow Dividers',
      values: { colorway: 'silver_chronometer', accentColor: '', legLength: 0.62, spreadAngle: 20, hasGraduatedArc: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Master Caliper',
      values: { colorway: 'admiralty_brass', accentColor: '', legLength: 0.90, spreadAngle: 44, hasGraduatedArc: true, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Chartroom Night Compass',
      values: { colorway: 'antique_bronze', accentColor: '#FF9E2C', legLength: 0.78, spreadAngle: 36, hasGraduatedArc: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Sleek Navigator Dividers',
      values: { colorway: 'silver_chronometer', accentColor: '#00E5FF', legLength: 0.82, spreadAngle: 28, hasGraduatedArc: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'maritime_brass_sextant',
    'antique_pocket_compass',
    'wooden_parallel_rulers',
    'brass_magnifying_loupe'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeLoftSurface,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['admiralty_brass', 'antique_bronze', 'silver_chronometer'], 'admiralty_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const legLength = clamp(options.legLength, 0.62, 0.90, 0.76);
  const spreadAngle = clamp(options.spreadAngle, 18, 46, 32);
  const hasGraduatedArc = options.hasGraduatedArc !== undefined ? Boolean(options.hasGraduatedArc) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, legLength, spreadAngle, hasGraduatedArc, nightMode, scale: S
  });

  const PALETTES = {
    admiralty_brass:    { brass: '#D4A24C', brassDark: '#9A6E2B', steel: '#C2CDD8', wood: '#6E4226', felt: '#233B34', glow: '#FF9E2C' },
    antique_bronze:     { brass: '#B67D43', brassDark: '#6E4927', steel: '#9AA6B2', wood: '#4D3020', felt: '#3D2329', glow: '#FF9E2C' },
    silver_chronometer: { brass: '#CBD5E0', brassDark: '#7C8A99', steel: '#E4ECF2', wood: '#363E4A', felt: '#1E2D44', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.admiralty_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const halfAng = (spreadAngle * 0.5) * (Math.PI / 180);
  const footH = 0.030 * S;
  const plinthW = 0.92 * S;
  const plinthH = 0.13 * S;
  const plinthD = 0.56 * S;
  const chartW = 0.80 * S;
  const chartH = 0.024 * S;
  const chartD = 0.44 * S;
  const chartTopY = footH + plinthH + chartH;
  const legLen = legLength * S;
  const shankLen = legLen * 0.72;
  const needleLen = legLen * 0.28;
  const hingeY = chartTopY + legLen * Math.cos(halfAng) - 0.012 * S;
  const rDrum = 0.056 * S;
  const hingeHalfD = 0.036 * S;
  const rBow = 0.082 * S;
  const arcRadius = legLen * 0.42;

  const L = strictLayout({
    S, halfAng, footH, plinthW, plinthH, plinthD, chartW, chartH, chartD,
    chartTopY, legLen, shankLen, needleLen, hingeY, rDrum, hingeHalfD, rBow, arcRadius
  });

  const matWood = makeMat('mat_div_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03 });
  const matFelt = makeMat('mat_div_felt', 'cloth_accent', { color: pal.felt, roughness: 0.88, metalness: 0.02, microKind: 'leather' });
  const matBrass = makeMat('mat_div_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
  const matBrassDark = makeMat('mat_div_brass_dark', 'secondary_trim', { color: pal.brassDark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86, microKind: 'knurled_grip' });
  const matSteel = makeMat('mat_div_steel', 'primary_surface', { color: pal.steel, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94 });
  const matJewel = makeMat('mat_div_jewel', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.admiralty_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_div_wood) matByName.mat_div_wood.color.set(p.wood);
    if (matByName.mat_div_felt) matByName.mat_div_felt.color.set(p.felt);
    if (matByName.mat_div_brass) matByName.mat_div_brass.color.set(p.brass);
    if (matByName.mat_div_brass_dark) matByName.mat_div_brass_dark.color.set(p.brassDark);
    if (matByName.mat_div_steel) matByName.mat_div_steel.color.set(p.steel);
    if (matByName.mat_div_jewel) {
      matByName.mat_div_jewel.color.set(gHex);
      setDayEmissive(matByName.mat_div_jewel, gHex, 0.22);
      setNightEmissive(matByName.mat_div_jewel, gHex, 1.45);
    }
    if (matByName.mat_div_plaque_decal) {
      setDayEmissive(matByName.mat_div_plaque_decal, gHex, 0.12);
      setNightEmissive(matByName.mat_div_plaque_decal, gHex, 1.15);
    }
  });

  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 3, roleProfile.smoothness);
  const plinthMesh = markNamedPart(makeMesh('chart_plinth_base', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.044 * S, 0.010 * S], [0.038 * S, 0.022 * S],
    [0.028 * S, L.footH], [0.032 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 14);
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.032 * S, 0.068 * S, 0.008 * S, 2, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`plinth_foot_${fTag}`, footGeo, matBrassDark);
      foot.position.set(sx * (L.plinthW * 0.42), 0, sz * (L.plinthD * 0.39));
      animGroup.add(foot);

      const clasp = makeMesh(`plinth_corner_clasp_${fTag}`, claspGeo, matBrass);
      clasp.position.set(sx * (L.plinthW * 0.5 - 0.026 * S), L.footH + L.plinthH - 0.012 * S, sz * (L.plinthD * 0.5 - 0.026 * S));
      animGroup.add(clasp);
    }
  }
  footGeo.dispose();
  claspGeo.dispose();

  const chartTabletGeo = makeRoundedBox(L.chartW, L.chartH, L.chartD, 0.008 * S, 2, 2.5);
  const chartTablet = markNamedPart(makeMesh('nautical_chart_tablet', chartTabletGeo, matFelt));
  chartTablet.position.set(0, L.footH + L.plinthH + L.chartH * 0.5 - 0.004 * S, 0);
  animGroup.add(chartTablet);
  chartTabletGeo.dispose();

  const matChartDecal = makeCanvasDecal('mat_div_chart_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EFE3C8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6B4F30';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.strokeStyle = 'rgba(107, 79, 48, 0.28)';
    for (let gx = 64; gx < w - 32; gx += 64) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 24); ctx2d.lineTo(gx, h - 24); ctx2d.stroke();
    }
    for (let gy = 64; gy < h - 32; gy += 64) {
      ctx2d.beginPath(); ctx2d.moveTo(24, gy); ctx2d.lineTo(w - 24, gy); ctx2d.stroke();
    }
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: 'rgba(0,0,0,0)', primaryColor: '#5B3E1E', accentColor: '#B87D32', transparentBg: true
    });
    ctx2d.fillStyle = '#4B3318';
    ctx2d.font = 'bold 18px serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MERCATOR CHART · 32°N', 36, h - 36, w * 0.45);
    ctx2d.textAlign = 'right';
    ctx2d.fillText('SCALE 1 : 50,000', w - 36, h - 36, w * 0.35);
  }, { width: 512, height: 320, roughness: 0.84, metalness: 0.02 });
  mountSurfaceDecal('nautical_chart_face', chartTablet, matChartDecal, [L.chartW * 0.92, L.chartD * 0.90], {
    face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const plaqueBezel = markNamedPart(makeMesh('showcase_plaque_bezel', bakeConvexEdgeHighlight(makeRoundedBox(0.35 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.6)), matBrass));
  mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);
  const matPlaqueDecal = makeCanvasDecal('mat_div_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E1A16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F6E6C2';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BRASS CHART DIVIDERS', w * 0.5, h * 0.48, w - 56);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = '20px sans-serif';
    ctx2d.fillText('ADMIRALTY NAVIGATION INSTRUMENT', w * 0.5, h * 0.78, w - 64);
  }, {
    width: 512, height: 144, roughness: 0.32, metalness: 0.30,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });
  mountSurfaceDecal('showcase_plaque_face', plaqueBezel, matPlaqueDecal, [0.30 * S, 0.064 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rulerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.014 * S, 0.044 * S, 0.004 * S, 1, 2.5));
  const rulerMesh = makeMesh('chart_scale_bar', rulerGeo, matBrass);
  rulerMesh.position.set(0.06 * S, L.chartTopY + 0.004 * S, 0.155 * S);
  rulerMesh.rotation.y = -0.06;
  animGroup.add(rulerMesh);
  rulerGeo.dispose();

  const weightPadGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.008 * S], [0, 0.008 * S]], 16);
  const weightPad = makeMesh('chart_weight_pad', weightPadGeo, matFelt);
  weightPad.position.set(-0.27 * S, L.chartTopY - 0.003 * S, -0.135 * S);
  animGroup.add(weightPad);
  weightPadGeo.dispose();

  const weightGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.046 * S, 0.014 * S], [0.036 * S, 0.022 * S],
    [0.014 * S, 0.030 * S], [0.022 * S, 0.046 * S], [0.016 * S, 0.056 * S], [0, 0.058 * S]
  ], 18);
  const weightMesh = markNamedPart(makeMesh('chart_brass_weight', weightGeo, matBrass));
  weightMesh.position.set(-0.27 * S, L.chartTopY + 0.003 * S, -0.135 * S);
  animGroup.add(weightMesh);
  weightGeo.dispose();

  const standBaseGeo = makeLatheProfile([
    [0, 0], [0.058 * S, 0], [0.054 * S, 0.016 * S], [0.034 * S, 0.028 * S], [0.024 * S, 0.042 * S], [0, 0.042 * S]
  ], 16);
  const standBase = markNamedPart(makeMesh('display_stand_base', standBaseGeo, matBrassDark));
  standBase.position.set(0, L.chartTopY - 0.006 * S, -0.145 * S);
  animGroup.add(standBase);
  standBaseGeo.dispose();

  const standPts = [
    [0, L.chartTopY + 0.030 * S, -0.145 * S],
    [0, L.chartTopY + (L.hingeY - L.chartTopY) * 0.48, -0.165 * S],
    [0, L.hingeY - 0.06 * S, -0.120 * S],
    [0, L.hingeY, -L.hingeHalfD - 0.010 * S]
  ];
  const standNeck = markNamedPart(makeMesh('display_stand_arm', makeTaperedTube(standPts, [0.018 * S, 0.015 * S, 0.013 * S, 0.015 * S], 18, 10), matBrassDark));
  animGroup.add(standNeck);

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.028 * S, 0.008 * S, 2, 2.5));
  const standYoke = makeMesh('display_stand_yoke', yokeGeo, matBrass);
  standYoke.position.set(0, L.hingeY, -L.hingeHalfD - 0.008 * S);
  animGroup.add(standYoke);
  yokeGeo.dispose();

  const drumGeo = makeLatheProfile([
    [0, -L.hingeHalfD], [L.rDrum * 0.86, -L.hingeHalfD], [L.rDrum, -L.hingeHalfD * 0.72],
    [L.rDrum * 1.04, 0], [L.rDrum, L.hingeHalfD * 0.72], [L.rDrum * 0.86, L.hingeHalfD], [0, L.hingeHalfD]
  ], 24);
  drumGeo.rotateX(Math.PI * 0.5);
  const hingeDrum = markNamedPart(makeMesh('divider_hinge_drum', drumGeo, matBrass));
  hingeDrum.position.set(0, L.hingeY, 0);
  animGroup.add(hingeDrum);
  drumGeo.dispose();

  const washerGeo = makeLatheProfile([
    [0, 0], [L.rDrum * 0.74, 0], [L.rDrum * 0.78, 0.006 * S], [L.rDrum * 0.62, 0.014 * S], [0, 0.014 * S]
  ], 20);
  washerGeo.rotateX(Math.PI * 0.5);
  const frontWasher = makeMesh('hinge_washer_front', washerGeo, matBrassDark);
  frontWasher.position.set(0, L.hingeY, L.hingeHalfD - 0.003 * S);
  const rearWasher = makeMesh('hinge_washer_rear', washerGeo, matBrassDark);
  rearWasher.rotation.y = Math.PI;
  rearWasher.position.set(0, L.hingeY, -L.hingeHalfD + 0.003 * S);
  animGroup.add(frontWasher, rearWasher);
  washerGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.hingeY, L.hingeHalfD + 0.012 * S], {
    role: 'energy_core', order: 'XYZ', axes: ['z'],
    idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));
  const jewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  jewelGeo.scale(1.0, 1.0, 0.55);
  corePivot.add(makeMesh('hinge_compass_jewel', jewelGeo, matJewel, false));
  jewelGeo.dispose();

  const bowNeckGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.032 * S, 0.012 * S], [0.020 * S, 0.028 * S], [0.024 * S, 0.040 * S], [0, 0.040 * S]
  ], 16);
  const bowNeck = makeMesh('divider_bow_neck', bowNeckGeo, matBrassDark);
  bowNeck.position.set(0, L.hingeY + L.rDrum * 0.82, 0);
  animGroup.add(bowNeck);
  bowNeckGeo.dispose();

  const bowCenterY = L.hingeY + L.rDrum * 0.82 + 0.034 * S + L.rBow;
  const bowPts = [];
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    bowPts.push([Math.cos(a) * L.rBow, bowCenterY + Math.sin(a) * L.rBow, 0]);
  }
  const bowRing = markNamedPart(makeMesh('divider_bow_ring', makeTaperedTube(bowPts, 0.016 * S, 28, 10, {
    closed: true, profile: 'strap', aspect: 1.35, widthHint: [0, 0, 1]
  }), matBrass));
  animGroup.add(bowRing);

  const finialGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.026 * S, 0.016 * S], [0.016 * S, 0.034 * S],
    [0.024 * S, 0.052 * S], [0.014 * S, 0.072 * S], [0.004 * S, 0.088 * S], [0, 0.090 * S]
  ], 16);
  const bowFinial = markNamedPart(makeMesh('divider_bow_finial', finialGeo, matBrass));
  bowFinial.position.set(0, bowCenterY + L.rBow - 0.004 * S, 0);
  animGroup.add(bowFinial);
  finialGeo.dispose();

  const legProfile = [
    [-1.0, 0.0], [-0.62, 0.72], [0.62, 0.72], [1.0, 0.0], [0.62, -0.72], [-0.62, -0.72]
  ];
  const shankGeo = makeLoftSurface(
    [[0, -0.028 * S, 0], [0, -L.shankLen * 0.48, 0], [0, -L.shankLen, 0]],
    [
      { t: 0.0, profile: legProfile, scaleX: 0.026 * S, scaleY: 0.024 * S },
      { t: 0.48, profile: legProfile, scaleX: 0.020 * S, scaleY: 0.019 * S },
      { t: 1.0, profile: legProfile, scaleX: 0.013 * S, scaleY: 0.013 * S }
    ],
    { tubularSeg: 14, radialSeg: 6, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
  );
  const shoulderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.034 * S, 0.036 * S], [0.034 * S, 0.036 * S], [0.026 * S, -0.052 * S], [-0.026 * S, -0.052 * S]
  ], 0.030 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }));
  const collarGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.020 * S, 0.008 * S], [0.017 * S, 0.022 * S],
    [0.020 * S, 0.034 * S], [0.015 * S, 0.042 * S], [0, 0.042 * S]
  ], 14);
  const needleGeo = makeLatheProfile([
    [0, 0], [0.0016 * S, 0.004 * S], [0.006 * S, L.needleLen * 0.45],
    [0.0115 * S, L.needleLen], [0.0115 * S, L.needleLen + 0.022 * S], [0, L.needleLen + 0.022 * S]
  ], 14);
  const screwGeo = makeLatheProfile([
    [0, 0], [0.007 * S, 0], [0.007 * S, 0.014 * S], [0.012 * S, 0.016 * S], [0.012 * S, 0.024 * S], [0, 0.024 * S]
  ], 12);

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const legPivot = markNamedPart(mountPivotAtLocal(`divider_leg_${side}_pivot`, animGroup, [0, L.hingeY, 0], {
      role: 'caliper_leg', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-28, 28] }
    }));
    const legOffset = makeOffsetGroup(legPivot, `divider_leg_${side}_offset`, { rot: [0, 0, sgn * L.halfAng] });

    const shoulder = makeMesh(`divider_shoulder_${side}`, shoulderGeo, matBrass);
    shoulder.position.set(0, -0.028 * S, sgn * 0.010 * S);
    legOffset.add(shoulder);

    const shank = markNamedPart(makeMesh(`divider_shank_${side}`, shankGeo, matBrass));
    legOffset.add(shank);

    const collar = makeMesh(`divider_collar_${side}`, collarGeo, matBrassDark);
    collar.position.set(0, -L.shankLen - 0.020 * S, 0);
    legOffset.add(collar);

    const setScrew = makeMesh(`divider_setscrew_${side}`, screwGeo, matBrass);
    setScrew.rotation.z = -sgn * Math.PI * 0.5;
    setScrew.position.set(sgn * 0.014 * S, -L.shankLen + 0.002 * S, 0);
    legOffset.add(setScrew);

    const needle = markNamedPart(makeMesh(`divider_needle_${side}`, needleGeo, matSteel));
    needle.position.set(0, -L.legLen, 0);
    legOffset.add(needle);
  }
  shankGeo.dispose();
  shoulderGeo.dispose();
  collarGeo.dispose();
  needleGeo.dispose();
  screwGeo.dispose();

  if (hasGraduatedArc) {
    const arcSpan = L.halfAng + 0.16;
    const arcPts = [];
    for (let i = 0; i <= 14; i++) {
      const a = -arcSpan + (i / 14) * (2 * arcSpan);
      arcPts.push([L.arcRadius * Math.sin(a), L.hingeY - L.arcRadius * Math.cos(a), 0]);
    }
    const wingArc = markNamedPart(makeMesh('divider_graduated_arc', makeTaperedTube(arcPts, 0.012 * S, 24, 8, {
      profile: 'strap', aspect: 1.55, widthHint: [0, 0, 1]
    }), matBrass));
    animGroup.add(wingArc);

    const guideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.044 * S, 0.007 * S, 2, 2.5));
    for (const side of ['l', 'r']) {
      const sgn = side === 'l' ? 1 : -1;
      const gx = sgn * L.arcRadius * Math.sin(L.halfAng);
      const gy = L.hingeY - L.arcRadius * Math.cos(L.halfAng);
      const guide = makeMesh(`arc_guide_${side}`, guideGeo, matBrassDark);
      guide.position.set(gx, gy, 0);
      guide.rotation.z = sgn * L.halfAng;
      animGroup.add(guide);
    }
    guideGeo.dispose();

    const thumbGeo = makeLatheProfile([
      [0, 0], [0.009 * S, 0], [0.009 * S, 0.036 * S], [0.026 * S, 0.040 * S],
      [0.028 * S, 0.056 * S], [0.024 * S, 0.062 * S], [0, 0.064 * S]
    ], 16);
    const thumbScrew = markNamedPart(makeMesh('arc_locking_thumbscrew', thumbGeo, matBrass));
    const rx = -L.arcRadius * Math.sin(L.halfAng);
    const ry = L.hingeY - L.arcRadius * Math.cos(L.halfAng);
    thumbScrew.position.set(rx - 0.016 * S * Math.cos(L.halfAng), ry - 0.016 * S * Math.sin(L.halfAng), 0);
    thumbScrew.rotation.z = Math.PI * 0.5 - L.halfAng;
    animGroup.add(thumbScrew);
    thumbGeo.dispose();

    const vernier = makeMesh('arc_vernier_index', bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.022 * S, 0.022 * S, 0.004 * S, 1, 2.5)), matJewel, false);
    vernier.position.set(0, L.hingeY - L.arcRadius, 0.012 * S);
    animGroup.add(vernier);

    makeStrutBetween('arc_rear_brace', [0, L.hingeY - L.arcRadius, -0.008 * S], [0, L.hingeY - L.arcRadius * 0.85, -0.140 * S], [0.007 * S, 0.008 * S], matBrassDark, { embed: 0.010 * S, parent: animGroup });
  }

  addSocket('label_anchor', animGroup, [0, bowCenterY + L.rBow + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_brass_chart_dividers',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}