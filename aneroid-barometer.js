// Asset: aneroid_barometer | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Sculpted brass aneroid barometer on mahogany plinth with articulated needle, set-hand, and optional side thermometer.
// Rig: handheld_showcase (zeroed needle_pivot & set_hand_pivot, 512px circular dial decal, night backlight ring).

export const meta = {
  id: 'aneroid_barometer',
  name: 'Brass Aneroid Barometer',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'scientific_instrument', 'customizable_colorway'],
  sceneTags: ['science', 'barometer', 'weather', 'brass', 'meteorology', 'instrument', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above crown hanging ring for floating telemetry or museum exhibition labels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nautical_brass',
      options: ['nautical_brass', 'observatory_bronze', 'clinical_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dialRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.44,
      step: 0.02
    },
    hasThermometerTube: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressureReading: {
      type: 'number',
      group: 'state',
      default: 0.55,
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Nautical Brass Barometer',
      values: { colorway: 'nautical_brass', accentColor: '', dialRadius: 0.36, hasThermometerTube: true, pressureReading: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Chrome Lab Gauge',
      values: { colorway: 'clinical_chrome', accentColor: '', dialRadius: 0.28, hasThermometerTube: false, pressureReading: 0.25, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Observatory Bronze',
      values: { colorway: 'observatory_bronze', accentColor: '', dialRadius: 0.44, hasThermometerTube: true, pressureReading: 0.85, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Storm Watch Night Dial',
      values: { colorway: 'nautical_brass', accentColor: '#FF9E2C', dialRadius: 0.38, hasThermometerTube: true, pressureReading: 0.15, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Bronze Desk Dial',
      values: { colorway: 'observatory_bronze', accentColor: '#00E5FF', dialRadius: 0.34, hasThermometerTube: false, pressureReading: 0.72, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_armillary_sphere',
    'antique_sextant_model',
    'galileo_thermometer_stand',
    'laboratory_hygrometer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile, makeMat, makeMesh,
    mountPivotAtLocal, makeOffsetGroup, mountOnBounds, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeRecessedPanel,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nautical_brass', 'observatory_bronze', 'clinical_chrome'], 'nautical_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dialRadius = clamp(options.dialRadius, 0.28, 0.44, 0.36);
  const hasThermometerTube = options.hasThermometerTube !== undefined ? Boolean(options.hasThermometerTube) : true;
  const pressureReading = clamp(options.pressureReading, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, dialRadius, hasThermometerTube, pressureReading, nightMode, scale: scaleVal
  });

  const PALETTES = {
    nautical_brass:     { wood: '#6E3F24', brass: '#D4A24C', iron: '#2B3442', pad: '#3A2328', glow: '#FF9E2C', dialBg: '#FBF4E4', dialInk: '#251D17', mercury: '#D63838' },
    observatory_bronze: { wood: '#4A3122', brass: '#B68246', iron: '#262A30', pad: '#242D2A', glow: '#FFB84D', dialBg: '#F4EBDA', dialInk: '#2B2118', mercury: '#C9442E' },
    clinical_chrome:    { wood: '#353D48', brass: '#C4CDD8', iron: '#242A34', pad: '#232830', glow: '#00E5FF', dialBg: '#F6FAFD', dialInk: '#1A2430', mercury: '#E03B52' }
  };
  const pal = PALETTES[colorway] || PALETTES.nautical_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const rDial = dialRadius * S;
  const rOuter = rDial + 0.052 * S;
  const drumD = Math.max(0.20 * S, rOuter * 0.52);
  const drumHalfD = drumD * 0.5;
  const footH = 0.032 * S;
  const plinthH = 0.125 * S;
  const plinthStepH = 0.034 * S;
  const plinthW = Math.max(0.66 * S, rOuter * 1.92);
  const plinthD = Math.max(0.42 * S, drumD * 1.85);
  const stemH = 0.145 * S;
  const drumY = footH + plinthH + plinthStepH + stemH + rOuter * 0.92;
  const dialFaceZ = drumHalfD * 0.36;
  const needleZ = dialFaceZ + 0.016 * S;
  const setHandZ = dialFaceZ + 0.028 * S;
  const glassSeatZ = drumHalfD * 0.84;
  const glassApexZ = drumHalfD + 0.026 * S;
  const thermoX = rOuter + 0.095 * S;
  const thermoH = rOuter * 1.38;

  const L = strictLayout({
    S, rDial, rOuter, drumD, drumHalfD, footH, plinthH, plinthStepH, plinthW, plinthD,
    stemH, drumY, dialFaceZ, needleZ, setHandZ, glassSeatZ, glassApexZ, thermoX, thermoH
  });

  const matWood = makeMat('mat_baro_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03
  });
  const matPad = makeMat('mat_baro_pad', 'cloth_accent', {
    color: pal.pad, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_baro_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_baro_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_baro_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false
  });
  const matMercury = makeMat('mat_baro_mercury', 'primary_surface', {
    color: pal.mercury, roughness: 0.14, metalness: 0.20,
    emissive: pal.mercury, emissiveIntensity: nightMode ? 0.45 : 0.08,
    dayEmissive: pal.mercury, dayEmissiveIntensity: 0.08,
    nightEmissive: pal.mercury, nightEmissiveIntensity: 0.45
  });
  const matGlow = makeMat('mat_baro_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nautical_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_baro_wood) matByName.mat_baro_wood.color.set(p.wood);
    if (matByName.mat_baro_pad) matByName.mat_baro_pad.color.set(p.pad);
    if (matByName.mat_baro_brass) matByName.mat_baro_brass.color.set(p.brass);
    if (matByName.mat_baro_iron) matByName.mat_baro_iron.color.set(p.iron);
    if (matByName.mat_baro_mercury) {
      matByName.mat_baro_mercury.color.set(p.mercury);
      setDayEmissive(matByName.mat_baro_mercury, p.mercury, 0.08);
      setNightEmissive(matByName.mat_baro_mercury, p.mercury, 0.45);
    }
    if (matByName.mat_baro_glow) {
      matByName.mat_baro_glow.color.set(gHex);
      setDayEmissive(matByName.mat_baro_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_baro_glow, gHex, 1.45);
    }
  });

  // 1. Stepped Mahogany Plinth, Turned Brass Feet & Spec Plaque
  const plinthBaseGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 2, roleProfile.smoothness);
  const plinthBase = markNamedPart(makeMesh('barometer_plinth_base', plinthBaseGeo, matWood));
  plinthBase.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthStepGeo = makeRoundedBox(L.plinthW * 0.84, L.plinthStepH, L.plinthD * 0.82, 0.014 * S, 2, roleProfile.smoothness);
  const plinthStep = markNamedPart(makeMesh('barometer_plinth_step', plinthStepGeo, matWood));
  plinthStep.position.set(0, L.footH + L.plinthH + L.plinthStepH * 0.5 - 0.004 * S, 0);
  animGroup.add(plinthStep);
  plinthStepGeo.dispose();

  const velvetPadGeo = makeRoundedBox(L.plinthW * 0.72, 0.012 * S, L.plinthD * 0.68, 0.005 * S, 1, 2.4);
  const velvetPad = makeMesh('barometer_plinth_inlay', velvetPadGeo, matPad);
  velvetPad.position.set(0, L.footH + L.plinthH + L.plinthStepH + 0.002 * S, 0);
  animGroup.add(velvetPad);
  velvetPadGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.044 * S, L.footH * 0.42],
    [0.032 * S, L.footH * 0.82],
    [0.038 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], lodSeg(14, 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`barometer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.plinthW * 0.41), 0, sz * (L.plinthD * 0.37));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.072 * S, 0.026 * S, 0.008 * S, 2, 2.6));
  const plaqueHousing = markNamedPart(makeMesh('barometer_plaque_bezel', plaqueGeo, matBrass));
  mountOnBounds(plaqueHousing, plinthBase, '+z', 0.008 * S, [0, 0, 0], animGroup);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_baro_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D1814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F7E7C4';
    ctx2d.font = 'bold 40px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ANEROID BAROMETER', w * 0.5, h * 0.38, w - 52);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = '600 24px sans-serif';
    ctx2d.fillText('960 - 1060 hPa  ·  COMPENSATED', w * 0.5, h * 0.72, w - 56);
  }, { width: 512, height: 144, roughness: 0.32, metalness: 0.28, transparent: false });
  mountSurfaceDecal('barometer_plaque_face', plaqueHousing, matPlaqueDecal, [0.24 * S, 0.052 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Central Turned Pedestal Stem & Curved Brass Cradle Arms
  const stemBaseY = L.footH + L.plinthH + L.plinthStepH - 0.008 * S;
  const stemTopY = L.drumY - L.rOuter + 0.024 * S;
  const stemSpan = Math.max(0.08 * S, stemTopY - stemBaseY);
  const stemGeo = makeLatheProfile([
    [0, 0],
    [0.092 * S, 0],
    [0.086 * S, stemSpan * 0.16],
    [0.056 * S, stemSpan * 0.30],
    [0.044 * S, stemSpan * 0.55],
    [0.062 * S, stemSpan * 0.74],
    [0.048 * S, stemSpan * 0.90],
    [0.066 * S, stemSpan],
    [0, stemSpan]
  ], lodSeg(20, 12));
  const stemMesh = markNamedPart(makeMesh('barometer_pedestal_stem', stemGeo, matBrass));
  stemMesh.position.set(0, stemBaseY, 0);
  animGroup.add(stemMesh);
  stemGeo.dispose();

  for (const sx of [-1, 1]) {
    const cradlePts = [
      [sx * 0.055 * S, stemBaseY + stemSpan * 0.25, 0],
      [sx * (L.rOuter * 0.58), L.drumY - L.rOuter * 0.86, 0],
      [sx * (L.rOuter * 0.96), L.drumY - L.rOuter * 0.36, 0],
      [sx * (L.rOuter * 1.02), L.drumY - L.rOuter * 0.02, 0]
    ];
    const cradleGeo = makeTaperedTube(cradlePts, [0.024 * S, 0.020 * S, 0.018 * S, 0.020 * S], lodSeg(14, 10), 8, {
      profile: 'strap', aspect: 1.55, widthHint: [0, 0, 1]
    });
    const cradleArm = makeMesh(`barometer_cradle_arm_${sx > 0 ? 'l' : 'r'}`, cradleGeo, matBrass);
    animGroup.add(cradleArm);
    cradleGeo.dispose();

    const trunnionGeo = makeLatheProfile([
      [0, 0],
      [0.032 * S, 0],
      [0.034 * S, 0.026 * S],
      [0.024 * S, 0.038 * S],
      [0, 0.038 * S]
    ], lodSeg(14, 10));
    const trunnion = makeMesh(`barometer_trunnion_${sx > 0 ? 'l' : 'r'}`, trunnionGeo, matBrass);
    trunnion.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    trunnion.position.set(sx * (L.rOuter - 0.008 * S), L.drumY, 0);
    animGroup.add(trunnion);
    trunnionGeo.dispose();
  }

  // 3. Sculpted Brass Barometer Drum, Stepped Bezel & Recessed Dial Cavity
  const drumProfile = [
    [0, -L.drumHalfD],
    [L.rOuter * 0.90, -L.drumHalfD],
    [L.rOuter * 0.98, -L.drumHalfD + 0.018 * S],
    [L.rOuter * 1.04, -L.drumHalfD + 0.034 * S],
    [L.rOuter * 1.04, -L.drumHalfD + 0.056 * S],
    [L.rOuter, -L.drumHalfD + 0.068 * S],
    [L.rOuter, L.drumHalfD - 0.044 * S],
    [L.rOuter * 1.05, L.drumHalfD - 0.032 * S],
    [L.rOuter * 1.05, L.drumHalfD - 0.008 * S],
    [L.rOuter * 0.98, L.drumHalfD],
    [L.rDial * 0.99, L.drumHalfD],
    [L.rDial * 0.95, L.dialFaceZ],
    [0, L.dialFaceZ]
  ];
  const drumGeo = makeLatheProfile(drumProfile, lodSeg(32, 20), null, 38);
  const drumMesh = markNamedPart(makeMesh('barometer_brass_drum', drumGeo, matBrass));
  drumMesh.rotation.x = Math.PI * 0.5;
  drumMesh.position.set(0, L.drumY, 0);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  // Recessed dial plate (separate clean +Z cap for exact circular decal mounting)
  const rDialCap = L.rDial * 0.94;
  const dialCapGeo = makeLatheProfile([
    [0, -0.010 * S],
    [rDialCap, -0.010 * S],
    [rDialCap, 0.006 * S],
    [0, 0.006 * S]
  ], lodSeg(28, 18));
  const dialCapMesh = markNamedPart(makeMesh('barometer_dial_plate', dialCapGeo, matIron));
  dialCapMesh.rotation.x = Math.PI * 0.5;
  dialCapMesh.position.set(0, L.drumY, L.dialFaceZ);
  animGroup.add(dialCapMesh);
  dialCapGeo.dispose();

  // 512px Circular Aneroid Barometer Dial Face Decal
  const matDialDecal = makeCanvasDecal('mat_baro_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.49;

    ctx2d.fillStyle = pal.dialBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
    ctx2d.fill();

    // Outer brass & ink rings
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax - 8, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.dialInk;
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax - 24, 0, Math.PI * 2);
    ctx2d.stroke();

    // Pressure scale ticks (960 to 1060 hPa spanning 135 deg -> 405 deg clockwise)
    const startDeg = 135;
    const sweepDeg = 270;
    for (let i = 0; i <= 50; i++) {
      const t = i / 50;
      const ang = (startDeg + t * sweepDeg) * Math.PI / 180;
      const isMajor = i % 5 === 0;
      const rIn = isMajor ? rMax - 54 : rMax - 40;
      const rOut = rMax - 25;
      ctx2d.strokeStyle = isMajor ? pal.dialInk : '#6A5B4B';
      ctx2d.lineWidth = isMajor ? 4 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
      ctx2d.lineTo(cx + Math.cos(ang) * rOut, cy + Math.sin(ang) * rOut);
      ctx2d.stroke();

      if (i % 10 === 0) {
        const val = 960 + i * 2;
        const rTxt = rMax - 76;
        ctx2d.fillStyle = pal.dialInk;
        ctx2d.font = 'bold 22px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(String(val), cx + Math.cos(ang) * rTxt, cy + Math.sin(ang) * rTxt, 64);
      }
    }

    // Weather sector labels
    const weatherLabels = [
      ['STORMY', 155, '#B23A2E'],
      ['RAIN', 212, '#3D5A80'],
      ['CHANGE', 270, pal.dialInk],
      ['FAIR', 328, '#2E6F40'],
      ['VERY DRY', 385, '#A6631B']
    ];
    for (const [label, deg, col] of weatherLabels) {
      const ang = deg * Math.PI / 180;
      const rLbl = rMax - 118;
      ctx2d.save();
      ctx2d.translate(cx + Math.cos(ang) * rLbl, cy + Math.sin(ang) * rLbl);
      ctx2d.rotate(ang + Math.PI * 0.5);
      ctx2d.fillStyle = col;
      ctx2d.font = 'bold 20px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(label, 0, 0, 110);
      ctx2d.restore();
    }

    // Inner open-heart aneroid capsule motif
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 58, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#E5D5B5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 52, 0, Math.PI * 2);
    ctx2d.fill();

    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 2.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(a) * 48, cy + Math.sin(a) * 48);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = pal.dialInk;
    ctx2d.font = 'bold 22px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BAROMETER', cx, cy + 92, 180);
    ctx2d.font = '600 16px sans-serif';
    ctx2d.fillText('HECTOPASCALS', cx, cy + 118, 160);
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.06 });

  mountSurfaceDecal('barometer_dial_face', dialCapMesh, matDialDecal, [rDialCap * 1.82, rDialCap * 1.82], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Inner Chapter Ring, Localized Night Backlight Ring & Front Bezel Studs
  const chapterRingGeo = new THREE.TorusGeometry(L.rDial * 0.945, 0.009 * S, 8, lodSeg(32, 20));
  const chapterRing = makeMesh('barometer_chapter_ring', chapterRingGeo, matBrass);
  chapterRing.position.set(0, L.drumY, L.dialFaceZ + 0.012 * S);
  animGroup.add(chapterRing);
  chapterRingGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(L.rDial * 0.965, 0.0055 * S, 6, lodSeg(32, 20));
  const glowRing = markNamedPart(makeMesh('barometer_backlight_ring', glowRingGeo, matGlow, false));
  glowRing.position.set(0, L.drumY, L.glassSeatZ - 0.010 * S);
  animGroup.add(glowRing);
  glowRingGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4 + Math.PI / 8;
    const stud = makeMesh(`barometer_bezel_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(
      Math.cos(ang) * (L.rOuter * 0.99),
      L.drumY + Math.sin(ang) * (L.rOuter * 0.99),
      L.drumHalfD - 0.004 * S
    );
    animGroup.add(stud);
  }
  studGeo.dispose();

  // 4. Articulated Pressure Needle & Brass Reference Set-Hand (Zeroed Rest Pose)
  const needleRotZ = (0.5 - pressureReading) * (Math.PI * 1.5);
  const needlePivot = markNamedPart(mountPivotAtLocal('needle_pivot', animGroup, [0, L.drumY, L.needleZ], {
    role: 'gauge_needle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-135, 135] },
    idleMotion: { swayAmpDeg: 2.5, swayHz: 0.35 }
  }));
  const needleOffset = makeOffsetGroup(needlePivot, 'needle_reading_offset', { rot: [0, 0, needleRotZ] });

  const needleLen = L.rDial * 0.80;
  const tailLen = L.rDial * 0.28;
  const needlePts = [
    [0, needleLen],
    [0.014 * S, needleLen * 0.72],
    [0.007 * S, needleLen * 0.68],
    [0.010 * S, 0.022 * S],
    [0.016 * S, -tailLen * 0.65],
    [0.026 * S, -tailLen],
    [0, -tailLen * 0.78],
    [-0.026 * S, -tailLen],
    [-0.016 * S, -tailLen * 0.65],
    [-0.010 * S, 0.022 * S],
    [-0.007 * S, needleLen * 0.68],
    [-0.014 * S, needleLen * 0.72]
  ];
  const needleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(needlePts, 0.006 * S, 0.0018 * S, {
    axis: 'z', bevelSegments: 1
  }));
  const needleMesh = markNamedPart(makeMesh('barometer_pressure_needle', needleGeo, matIron));
  needleOffset.add(needleMesh);
  needleGeo.dispose();

  const needleTipJewel = makeMesh('barometer_needle_jewel', new THREE.SphereGeometry(0.011 * S, 8, 6), matGlow, false);
  needleTipJewel.position.set(0, needleLen * 0.64, 0.005 * S);
  needleOffset.add(needleTipJewel);

  // Brass reference set-hand (slightly offset from main needle so both read clearly)
  const setHandRotZ = (0.5 - clamp(pressureReading - 0.12, 0.05, 0.95, 0.43)) * (Math.PI * 1.5);
  const setHandPivot = markNamedPart(mountPivotAtLocal('set_hand_pivot', animGroup, [0, L.drumY, L.setHandZ], {
    role: 'reference_pointer',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-135, 135] }
  }));
  const setHandOffset = makeOffsetGroup(setHandPivot, 'set_hand_offset', { rot: [0, 0, setHandRotZ] });
  const setHandPts = [
    [0, L.rDial * 0.76],
    [0.010 * S, L.rDial * 0.60],
    [0.005 * S, 0.014 * S],
    [0.012 * S, -L.rDial * 0.16],
    [-0.012 * S, -L.rDial * 0.16],
    [-0.005 * S, 0.014 * S],
    [-0.010 * S, L.rDial * 0.60]
  ];
  const setHandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(setHandPts, 0.0045 * S, 0.0014 * S, {
    axis: 'z', bevelSegments: 1
  }));
  const setHandMesh = markNamedPart(makeMesh('barometer_set_hand', setHandGeo, matBrass));
  setHandOffset.add(setHandMesh);
  setHandGeo.dispose();

  // Center brass pivot boss
  const hubCapGeo = makeLatheProfile([
    [0, 0],
    [0.030 * S, 0],
    [0.028 * S, 0.018 * S],
    [0.018 * S, 0.030 * S],
    [0, 0.032 * S]
  ], lodSeg(16, 10));
  const hubCap = makeMesh('barometer_center_hub', hubCapGeo, matBrass);
  hubCap.rotation.x = Math.PI * 0.5;
  hubCap.position.set(0, L.drumY, L.dialFaceZ + 0.004 * S);
  animGroup.add(hubCap);
  hubCapGeo.dispose();

  // 5. Convex Optical Glass Crystal & External Knurled Set-Knob
  const rGlass = L.rDial * 0.96;
  const glassDomeH = L.glassApexZ - L.glassSeatZ;
  const glassProfile = [];
  const domeSteps = 8;
  glassProfile.push([0, glassDomeH]);
  for (let i = 1; i <= domeSteps; i++) {
    const u = i / domeSteps;
    const rad = rGlass * u;
    const h = glassDomeH * (1 - u * u * 0.85);
    glassProfile.push([rad, h]);
  }
  glassProfile.push([rGlass, 0]);
  glassProfile.push([0, 0]);
  const glassGeo = makeLatheProfile(glassProfile, lodSeg(28, 18));
  const glassMesh = markNamedPart(makeMesh('barometer_crystal_dome', glassGeo, matGlass, false));
  glassMesh.rotation.x = Math.PI * 0.5;
  glassMesh.position.set(0, L.drumY, L.glassSeatZ);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0],
    [0.007 * S, 0],
    [0.007 * S, 0.044 * S],
    [0.026 * S, 0.048 * S],
    [0.028 * S, 0.062 * S],
    [0.022 * S, 0.068 * S],
    [0, 0.068 * S]
  ], lodSeg(16, 10));
  const setKnob = markNamedPart(makeMesh('barometer_set_knob', knobGeo, matBrass));
  setKnob.rotation.x = Math.PI * 0.5;
  setKnob.position.set(0, L.drumY, L.setHandZ + 0.004 * S);
  animGroup.add(setKnob);
  knobGeo.dispose();

  // 6. Top Nautical Hanging Crown Finial & Bail Ring
  const crownBaseY = L.drumY + L.rOuter - 0.012 * S;
  const crownGeo = makeLatheProfile([
    [0, 0],
    [0.046 * S, 0],
    [0.042 * S, 0.022 * S],
    [0.024 * S, 0.042 * S],
    [0.032 * S, 0.062 * S],
    [0.018 * S, 0.082 * S],
    [0, 0.088 * S]
  ], lodSeg(16, 10));
  const crownFinial = markNamedPart(makeMesh('barometer_crown_finial', crownGeo, matBrass));
  crownFinial.position.set(0, crownBaseY, 0);
  animGroup.add(crownFinial);
  crownGeo.dispose();

  const bailRingGeo = new THREE.TorusGeometry(0.056 * S, 0.011 * S, 8, lodSeg(20, 14));
  const bailRing = markNamedPart(makeMesh('barometer_hanging_ring', bailRingGeo, matBrass));
  bailRing.position.set(0, crownBaseY + 0.112 * S, 0);
  animGroup.add(bailRing);
  bailRingGeo.dispose();

  // 7. Rear Calibration Bay & Keyhole Wall-Mount Detail (BACK 3/4 Polish)
  const rearBayGeo = makeRecessedPanel(L.rOuter * 0.72, L.rOuter * 0.72, 0.028 * S, 0.028 * S, 0.018 * S, 0.006 * S);
  const rearBay = markNamedPart(makeMesh('barometer_rear_bay', rearBayGeo, matIron));
  rearBay.rotation.y = Math.PI;
  rearBay.position.set(0, L.drumY, -L.drumHalfD + 0.008 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const calScrewGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.024 * S, 0.016 * S],
    [0, 0.016 * S]
  ], lodSeg(14, 10));
  const calScrew = makeMesh('barometer_rear_cal_screw', calScrewGeo, matBrass);
  calScrew.rotation.x = -Math.PI * 0.5;
  calScrew.position.set(0, L.drumY, -L.drumHalfD - 0.002 * S);
  animGroup.add(calScrew);
  calScrewGeo.dispose();

  const rearScrewGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const screw = makeMesh(`barometer_rear_screw_${i + 1}`, rearScrewGeo, matBrass);
    screw.position.set(
      Math.cos(ang) * (L.rOuter * 0.72),
      L.drumY + Math.sin(ang) * (L.rOuter * 0.72),
      -L.drumHalfD + 0.002 * S
    );
    animGroup.add(screw);
  }
  rearScrewGeo.dispose();

  // 8. Optional Side-Mounted Mercury Thermometer Module (Structure Knob)
  if (hasThermometerTube) {
    const thermoBackW = 0.088 * S;
    const thermoBackD = 0.032 * S;
    const thermoPlateGeo = makeRoundedBox(thermoBackW, L.thermoH, thermoBackD, 0.010 * S, 2, roleProfile.smoothness);
    const thermoPlate = markNamedPart(makeMesh('barometer_thermo_plate', thermoPlateGeo, matWood));
    thermoPlate.position.set(L.thermoX, L.drumY, 0);
    animGroup.add(thermoPlate);
    thermoPlateGeo.dispose();

    // Twin horizontal brass brackets bridging drum to thermometer housing
    for (const sy of [-1, 1]) {
      const bY = L.drumY + sy * (L.thermoH * 0.28);
      makeStrutBetween(
        `barometer_thermo_bracket_${sy > 0 ? 'top' : 'bot'}`,
        [L.rOuter * 0.92, bY, 0],
        [L.thermoX - thermoBackW * 0.35, bY, 0],
        0.014 * S,
        matBrass,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const matThermoScale = makeCanvasDecal('mat_baro_thermo_scale', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.dialBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = pal.dialInk;
      ctx2d.font = 'bold 26px serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('°C', w * 0.26, 42, 48);
      ctx2d.fillText('°F', w * 0.74, 42, 48);
      for (let t = 0; t <= 16; t++) {
        const yPos = 72 + (t / 16) * (h - 140);
        const major = t % 4 === 0;
        ctx2d.strokeStyle = pal.dialInk;
        ctx2d.lineWidth = major ? 3 : 1.5;
        ctx2d.beginPath();
        ctx2d.moveTo(16, yPos);
        ctx2d.lineTo(major ? 44 : 32, yPos);
        ctx2d.moveTo(w - 16, yPos);
        ctx2d.lineTo(w - (major ? 44 : 32), yPos);
        ctx2d.stroke();
      }
    }, { width: 128, height: 512, roughness: 0.42, metalness: 0.05, transparent: false });
    mountSurfaceDecal('barometer_thermo_scale_face', thermoPlate, matThermoScale, [thermoBackW * 0.80, L.thermoH * 0.88], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const tubeZ = thermoBackD * 0.5 + 0.018 * S;
    const tubeSpan = L.thermoH * 0.76;
    const bulbY = L.drumY - tubeSpan * 0.42;

    // Glass capillary tube & opaque mercury bulb/column
    const glassTubeGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0.004 * S],
      [0.024 * S, 0.022 * S],
      [0.013 * S, 0.044 * S],
      [0.013 * S, tubeSpan],
      [0, tubeSpan + 0.008 * S]
    ], lodSeg(14, 10));
    const glassTube = markNamedPart(makeMesh('barometer_thermo_glass', glassTubeGeo, matGlass, false));
    glassTube.position.set(L.thermoX, bulbY - 0.012 * S, tubeZ);
    animGroup.add(glassTube);
    glassTubeGeo.dispose();

    const mercuryFillH = tubeSpan * (0.35 + pressureReading * 0.45);
    const mercuryGeo = makeLatheProfile([
      [0, 0],
      [0.017 * S, 0.004 * S],
      [0.018 * S, 0.018 * S],
      [0.007 * S, 0.036 * S],
      [0.007 * S, mercuryFillH],
      [0, mercuryFillH + 0.004 * S]
    ], lodSeg(12, 8));
    const mercuryMesh = makeMesh('barometer_thermo_mercury', mercuryGeo, matMercury);
    mercuryMesh.position.set(L.thermoX, bulbY - 0.008 * S, tubeZ);
    animGroup.add(mercuryMesh);
    mercuryGeo.dispose();

    const strapGeo = makeRoundedBox(thermoBackW * 0.84, 0.018 * S, 0.030 * S, 0.004 * S, 1, 2.4);
    for (const sy of [-0.20, 0.28]) {
      const strap = makeMesh(`barometer_thermo_collar_${sy > 0 ? 'top' : 'bot'}`, strapGeo, matBrass);
      strap.position.set(L.thermoX, L.drumY + sy * L.thermoH, tubeZ - 0.006 * S);
      animGroup.add(strap);
    }
    strapGeo.dispose();
  }

  // 9. Standard Socket & Analytical Collider
  addSocket('label_anchor', animGroup, [0, crownBaseY + 0.22 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_barometer_main',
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