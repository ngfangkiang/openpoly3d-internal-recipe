// Asset: mahogany_banjo_barometer | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Wall-mounted Georgian mahogany banjo wheel barometer with brass bezels, articulated needles, thermometer, and spirit level.

export const meta = {
  id: 'mahogany_banjo_barometer',
  name: 'Mahogany Banjo Barometer',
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
  affordances: ['wall_mounted', 'weather_instrument', 'customizable_colorway', 'night_accent'],
  sceneTags: ['barometer', 'banjo', 'mahogany', 'antique', 'weather', 'brass', 'retro', 'wall_prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear brass keyhole hanger flush with the mounting wall (-Z)',
    top_stack: 'Upper pediment crest anchor for small decorative trim or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mahogany_brass',
      options: ['mahogany_brass', 'walnut_pewter', 'ebony_gilded']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.78,
      max: 1.18,
      step: 0.04
    },
    hasSwanPediment: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHygrometer: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressureReading: {
      type: 'number',
      group: 'state',
      default: 0.6,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Georgian Mahogany Hero',
      values: {
        colorway: 'mahogany_brass',
        accentColor: '',
        caseHeight: 0.96,
        hasSwanPediment: true,
        hasHygrometer: true,
        pressureReading: 0.6,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Walnut Study',
      values: {
        colorway: 'walnut_pewter',
        accentColor: '',
        caseHeight: 0.78,
        hasSwanPediment: false,
        hasHygrometer: false,
        pressureReading: 0.2,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Ebony Observatory',
      values: {
        colorway: 'ebony_gilded',
        accentColor: '',
        caseHeight: 1.18,
        hasSwanPediment: true,
        hasHygrometer: true,
        pressureReading: 0.85,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Storm Watch Night Glow',
      values: {
        colorway: 'mahogany_brass',
        accentColor: '#FF9E2C',
        caseHeight: 1.0,
        hasSwanPediment: true,
        hasHygrometer: false,
        pressureReading: 0.15,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Arched Pewter Mariner',
      values: {
        colorway: 'walnut_pewter',
        accentColor: '#00E5FF',
        caseHeight: 0.88,
        hasSwanPediment: false,
        hasHygrometer: true,
        pressureReading: 0.5,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'antique_brass_sextant',
    'victorian_wall_pendulum_clock',
    'brass_maritime_compass',
    'mahogany_reading_sconce'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mahogany_brass', 'walnut_pewter', 'ebony_gilded'], 'mahogany_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseHeight = clamp(options.caseHeight, 0.78, 1.18, 0.96);
  const hasSwanPediment = options.hasSwanPediment !== undefined ? Boolean(options.hasSwanPediment) : true;
  const hasHygrometer = options.hasHygrometer !== undefined ? Boolean(options.hasHygrometer) : true;
  const pressureReading = clamp(options.pressureReading, 0.0, 1.0, 0.6);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, caseHeight, hasSwanPediment, hasHygrometer, pressureReading, nightMode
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
    mahogany_brass: {
      wood: '#6E2B1C',
      woodBack: '#4E1E13',
      inlay: '#DFC18A',
      brass: '#D4A24C',
      steel: '#26384E',
      dial: '#EFE9DC',
      liquid: '#C93B4B',
      glow: '#FF9E2C'
    },
    walnut_pewter: {
      wood: '#6A4B31',
      woodBack: '#493320',
      inlay: '#E5D3B3',
      brass: '#A9B4BF',
      steel: '#2B313B',
      dial: '#F2F0EA',
      liquid: '#2F6FD6',
      glow: '#00E5FF'
    },
    ebony_gilded: {
      wood: '#332C2E',
      woodBack: '#211D1F',
      inlay: '#D9B166',
      brass: '#E5B94E',
      steel: '#1E2C3E',
      dial: '#F5EFE2',
      liquid: '#D44242',
      glow: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = caseHeight / 0.96;
  const caseDepth = 0.052 * S;
  const halfD = caseDepth * 0.5;
  const backThick = 0.012 * S;
  const drumY = -0.17 * S;
  const rDrum = 0.148 * S;
  const rDial = 0.106 * S;
  const rBezelOut = 0.124 * S;
  const bezelD = 0.032 * S;
  const thermoY = 0.125 * S;
  const thermoW = 0.072 * S;
  const thermoH = 0.212 * S;
  const thermoD = 0.022 * S;
  const hygroY = 0.345 * S;
  const rHygro = 0.036 * S;
  const rHygroOut = 0.046 * S;
  const spiritY = -0.376 * S;
  const spiritW = 0.094 * S;
  const spiritH = 0.040 * S;
  const crestTopY = 0.465 * S;
  const bottomTipY = -0.478 * S;
  const dialPlateZ = halfD + 0.008 * S;

  const L = strictLayout({
    S,
    caseHeight,
    caseDepth,
    halfD,
    backThick,
    drumY,
    rDrum,
    rDial,
    rBezelOut,
    bezelD,
    thermoY,
    thermoW,
    thermoH,
    thermoD,
    hygroY,
    rHygro,
    rHygroOut,
    spiritY,
    spiritW,
    spiritH,
    crestTopY,
    bottomTipY,
    dialPlateZ
  });

  const matWood = makeMat('mat_barometer_mahogany', 'wood_natural', {
    color: pal.wood,
    roughness: 0.68,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWoodBack = makeMat('mat_barometer_backwood', 'wood_natural', {
    color: pal.woodBack,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matInlay = makeMat('mat_barometer_inlay', 'secondary_trim', {
    color: pal.inlay,
    roughness: 0.56,
    metalness: 0.04
  });
  const matBrass = makeMat('mat_barometer_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_barometer_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matDialBg = makeMat('mat_barometer_dial_bg', 'primary_surface', {
    color: pal.dial,
    roughness: 0.46,
    metalness: 0.08
  });
  const matGlass = makeMat('mat_barometer_glass', 'glass_clear', {
    color: '#CBE7F5',
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLiquid = makeMat('mat_barometer_liquid', 'emissive_core', {
    color: pal.liquid,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: pal.liquid,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_barometer_mahogany) matByName.mat_barometer_mahogany.color.set(p.wood);
    if (matByName.mat_barometer_backwood) matByName.mat_barometer_backwood.color.set(p.woodBack);
    if (matByName.mat_barometer_inlay) matByName.mat_barometer_inlay.color.set(p.inlay);
    if (matByName.mat_barometer_brass) matByName.mat_barometer_brass.color.set(p.brass);
    if (matByName.mat_barometer_steel) matByName.mat_barometer_steel.color.set(p.steel);
    if (matByName.mat_barometer_dial_bg) matByName.mat_barometer_dial_bg.color.set(p.dial);
    if (matByName.mat_barometer_liquid) {
      matByName.mat_barometer_liquid.color.set(p.liquid);
      setDayEmissive(matByName.mat_barometer_liquid, p.liquid, 0.16);
      setNightEmissive(matByName.mat_barometer_liquid, gHex, 1.35);
    }
  });

  // 1. Primary Banjo Case Silhouette (Right half mirrored for clean symmetry)
  const rightProfile = [
    [0, L.bottomTipY],
    [0.046 * S, -0.456 * S],
    [0.072 * S, -0.412 * S],
    [0.066 * S, -0.352 * S]
  ];
  const drumArcSteps = 9;
  for (let i = 0; i <= drumArcSteps; i++) {
    const deg = -60 + (120 * i) / drumArcSteps;
    const rad = (deg * Math.PI) / 180;
    rightProfile.push([Math.cos(rad) * L.rDrum, L.drumY + Math.sin(rad) * L.rDrum]);
  }
  rightProfile.push(
    [0.058 * S, 0.015 * S],
    [0.056 * S, 0.252 * S],
    [0.078 * S, 0.312 * S],
    [0.086 * S, 0.368 * S],
    [0.068 * S, 0.422 * S],
    [0.032 * S, 0.454 * S],
    [0, L.crestTopY]
  );
  const casePts = rightProfile.slice();
  for (let i = rightProfile.length - 2; i >= 1; i--) {
    casePts.push([-rightProfile[i][0], rightProfile[i][1]]);
  }

  const caseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(casePts, L.caseDepth, 0.008 * S, {
    axis: 'z',
    cornerRadius: 0.007 * S,
    bevelSegments: 2,
    smoothBevel: true,
    bevelHighlight: 0.12
  }));
  const caseMesh = markNamedPart(makeMesh('banjo_case_body', caseGeo, matWood));
  caseMesh.position.set(0, 0, 0);
  animGroup.add(caseMesh);
  caseGeo.dispose();

  // Satinwood perimeter inlay piping around front face
  const inlayPts = casePts.map(([px, py]) => [px * 0.88, py * 0.965, L.halfD + 0.005 * S]);
  const inlayGeo = makeTaperedTube(inlayPts, 0.0036 * S, 48, 6, {
    closed: true,
    profile: 'd_trim',
    normalHint: [0, 0, 1]
  });
  const inlayMesh = markNamedPart(makeMesh('banjo_front_inlay', inlayGeo, matInlay));
  animGroup.add(inlayMesh);
  inlayGeo.dispose();

  // Rear mounting backboard, inspection service plate & brass keyhole hanger (back_34 detail)
  const backPts = casePts.map(([px, py]) => [px * 0.90, py * 0.96]);
  const backGeo = makeBeveledExtrude(backPts, L.backThick, 0.003 * S, {
    axis: 'z',
    cornerRadius: 0.005 * S,
    bevelSegments: 1
  });
  const backMesh = markNamedPart(makeMesh('banjo_back_plate', backGeo, matWoodBack));
  backMesh.position.set(0, 0, -L.halfD - L.backThick * 0.45);
  animGroup.add(backMesh);
  backGeo.dispose();

  const servicePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.115 * S, 0.008 * S, 0.012 * S, 1, 2.6));
  const servicePlate = markNamedPart(makeMesh('banjo_service_hatch', servicePlateGeo, matBrass));
  servicePlate.position.set(0, L.drumY, -L.halfD - L.backThick - 0.002 * S);
  animGroup.add(servicePlate);
  servicePlateGeo.dispose();

  const screwGeo = new THREE.SphereGeometry(0.0045 * S, 6, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const sc = makeMesh(`service_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matSteel);
      sc.position.set(sx * 0.042 * S, L.drumY + sy * 0.042 * S, -L.halfD - L.backThick - 0.006 * S);
      animGroup.add(sc);
    }
  }
  screwGeo.dispose();

  const hangerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.007 * S, 0.006 * S, 1, 2.5));
  const hangerMesh = markNamedPart(makeMesh('banjo_wall_hanger', hangerGeo, matBrass));
  hangerMesh.position.set(0, 0.36 * S, -L.halfD - L.backThick - 0.002 * S);
  animGroup.add(hangerMesh);
  hangerGeo.dispose();

  // 2. Main Barometer Dial Assembly
  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rBezelOut + 0.009 * S, 0],
    [L.rBezelOut + 0.007 * S, 0.011 * S],
    [0, 0.011 * S]
  ], 28);
  const collarMesh = markNamedPart(makeMesh('barometer_wood_collar', collarGeo, matWoodBack));
  collarMesh.rotation.x = Math.PI / 2;
  collarMesh.position.set(0, L.drumY, L.halfD - 0.001 * S);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const dialPlateGeo = makeLatheProfile([
    [0, 0],
    [L.rDial, 0],
    [L.rDial, 0.009 * S],
    [0, 0.009 * S]
  ], 32);
  const dialPlate = markNamedPart(makeMesh('barometer_dial_plate', dialPlateGeo, matDialBg));
  dialPlate.rotation.x = Math.PI / 2;
  dialPlate.position.set(0, L.drumY, L.dialPlateZ);
  animGroup.add(dialPlate);
  dialPlateGeo.dispose();

  const matBaroDecal = makeCanvasDecal('mat_barometer_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.48;
    const grad = ctx2d.createRadialGradient(cx, cy, rad * 0.1, cx, cy, rad);
    grad.addColorStop(0, '#FBF8F0');
    grad.addColorStop(0.82, '#EDE5D4');
    grad.addColorStop(1, '#D5C7AE');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#2A231D';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.92, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();

    // Graduation ticks from -135 deg to +135 deg around top
    for (let i = 0; i <= 30; i++) {
      const a = ((-225 + i * 9) * Math.PI) / 180;
      const isMajor = i % 5 === 0;
      const r0 = rad * (isMajor ? 0.78 : 0.84);
      const r1 = rad * 0.92;
      ctx2d.lineWidth = isMajor ? 4 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();
    }

    // Pressure numerals 28..31
    ctx2d.fillStyle = '#1E1915';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const labels = [
      { txt: '28', deg: -210 },
      { txt: '29', deg: -140 },
      { txt: '30', deg: -40 },
      { txt: '31', deg: 30 }
    ];
    for (const lb of labels) {
      const a = (lb.deg * Math.PI) / 180;
      ctx2d.fillText(lb.txt, cx + Math.cos(a) * rad * 0.65, cy + Math.sin(a) * rad * 0.65, 56);
    }

    // Classic weather legends
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.fillText('CHANGE', cx, cy - rad * 0.42, 130);
    ctx2d.font = 'bold 18px Georgia, serif';
    ctx2d.fillText('RAIN', cx - rad * 0.40, cy - rad * 0.16, 86);
    ctx2d.fillText('FAIR', cx + rad * 0.40, cy - rad * 0.16, 86);
    ctx2d.fillText('STORMY', cx - rad * 0.36, cy + rad * 0.24, 96);
    ctx2d.fillText('VERY DRY', cx + rad * 0.36, cy + rad * 0.24, 102);

    // Ornate compass rosette center
    ctx2d.strokeStyle = '#7A5B2C';
    ctx2d.lineWidth = 2.5;
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.22, cy + Math.sin(a) * rad * 0.22);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#4A3828';
    ctx2d.font = 'italic 16px Georgia, serif';
    ctx2d.fillText('WARRANTED', cx, cy + rad * 0.56, 150);
  }, {
    width: 512,
    height: 512,
    roughness: 0.42,
    metalness: 0.08,
    clipCircle: true
  });

  mountSurfaceDecal('barometer_dial_face', dialPlate, matBaroDecal, [L.rDial * 1.80, L.rDial * 1.80], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Turned brass outer bezel ring (closed cross-section loop)
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rDial - 0.003 * S, 0],
    [L.rBezelOut, 0],
    [L.rBezelOut, L.bezelD * 0.38],
    [L.rBezelOut - 0.006 * S, L.bezelD * 0.82],
    [L.rDial + 0.004 * S, L.bezelD],
    [L.rDial - 0.003 * S, L.bezelD * 0.86],
    [L.rDial - 0.003 * S, 0]
  ], 32));
  const bezelMesh = markNamedPart(makeMesh('barometer_brass_bezel', bezelGeo, matBrass));
  bezelMesh.rotation.x = Math.PI / 2;
  bezelMesh.position.set(0, L.drumY, L.dialPlateZ);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  // Asymmetric brass bezel side hinge (-X) & clasp latch (+X)
  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.036 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  const bezelHinge = makeMesh('barometer_bezel_hinge', hingeGeo, matBrass);
  bezelHinge.position.set(-L.rBezelOut - 0.004 * S, L.drumY, L.dialPlateZ + L.bezelD * 0.48);
  animGroup.add(bezelHinge);
  hingeGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.022 * S, 0.020 * S, 0.005 * S, 1, 2.6));
  const bezelClasp = makeMesh('barometer_bezel_clasp', claspGeo, matBrass);
  bezelClasp.position.set(L.rBezelOut + 0.005 * S, L.drumY, L.dialPlateZ + L.bezelD * 0.52);
  animGroup.add(bezelClasp);
  claspGeo.dispose();

  // Articulated main barometer indicator needle (Zeroed Rest Pose -> OffsetGroup)
  const needleZ = L.dialPlateZ + 0.017 * S;
  const needleAngleRad = (0.5 - pressureReading) * 2.35;
  const needlePivot = markNamedPart(mountPivotAtLocal('barometer_needle_pivot', animGroup, [0, L.drumY, needleZ], {
    role: 'barometer_needle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-145, 145] }
  }));
  const needleOffset = makeOffsetGroup(needlePivot, 'barometer_needle_offset', { rot: [0, 0, needleAngleRad] });

  const mainNeedleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, L.rDial * 0.84],
    [0.007 * S, L.rDial * 0.60],
    [0.0032 * S, L.rDial * 0.56],
    [0.0045 * S, -L.rDial * 0.24],
    [0.009 * S, -L.rDial * 0.32],
    [0, -L.rDial * 0.40],
    [-0.009 * S, -L.rDial * 0.32],
    [-0.0045 * S, -L.rDial * 0.24],
    [-0.0032 * S, L.rDial * 0.56],
    [-0.007 * S, L.rDial * 0.60]
  ], 0.0032 * S, 0.0008 * S, { axis: 'z', bevelSegments: 1 }));
  const mainNeedle = markNamedPart(makeMesh('barometer_main_needle', mainNeedleGeo, matSteel));
  needleOffset.add(mainNeedle);
  mainNeedleGeo.dispose();

  // Articulated brass reference set-hand pointer
  const setHandPivot = markNamedPart(mountPivotAtLocal('set_hand_pivot', animGroup, [0, L.drumY, needleZ + 0.006 * S], {
    role: 'reference_pointer',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-145, 145] }
  }));
  const setHandOffset = makeOffsetGroup(setHandPivot, 'set_hand_offset', { rot: [0, 0, needleAngleRad + 0.28] });
  const setHandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, L.rDial * 0.78],
    [0.0045 * S, L.rDial * 0.62],
    [0.0024 * S, -L.rDial * 0.18],
    [-0.0024 * S, -L.rDial * 0.18],
    [-0.0045 * S, L.rDial * 0.62]
  ], 0.0026 * S, 0.0006 * S, { axis: 'z', bevelSegments: 1 }));
  const setHandMesh = markNamedPart(makeMesh('barometer_set_hand', setHandGeo, matBrass));
  setHandOffset.add(setHandMesh);
  setHandGeo.dispose();

  // Convex glass dome + central brass adjusting knob
  const glassDomePts = [];
  const domeSegs = 8;
  for (let i = 0; i <= domeSegs; i++) {
    const t = i / domeSegs;
    const r = t * (L.rDial + 0.002 * S);
    const y = Math.cos(t * Math.PI * 0.5) * 0.015 * S;
    glassDomePts.push([r, y]);
  }
  const glassGeo = makeLatheProfile(glassDomePts, 28);
  const glassMesh = markNamedPart(makeMesh('barometer_glass_dome', glassGeo, matGlass, false));
  glassMesh.rotation.x = Math.PI / 2;
  glassMesh.position.set(0, L.drumY, L.dialPlateZ + L.bezelD * 0.84);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.008 * S, 0],
    [0.006 * S, 0.009 * S],
    [0.012 * S, 0.013 * S],
    [0.012 * S, 0.020 * S],
    [0.006 * S, 0.023 * S],
    [0, 0.024 * S]
  ], 16));
  const centerKnob = markNamedPart(makeMesh('barometer_center_knob', knobGeo, matBrass));
  centerKnob.rotation.x = Math.PI / 2;
  centerKnob.position.set(0, L.drumY, L.dialPlateZ + L.bezelD * 0.84 + 0.011 * S);
  animGroup.add(centerKnob);
  knobGeo.dispose();

  // Night-reading amber jewel pip at 12 o'clock on top of bezel (<= 10% accent)
  const bezelPip = makeMesh('barometer_night_pip', new THREE.SphereGeometry(0.0065 * S, 10, 8), matLiquid, false);
  bezelPip.position.set(0, L.drumY + L.rBezelOut - 0.005 * S, L.dialPlateZ + L.bezelD * 0.92);
  animGroup.add(bezelPip);

  // 3. Neck Thermometer Recessed Box, Scale & Glass Capillary Tube
  const thermoBoxGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.thermoW, L.thermoH, L.thermoD, 0.009 * S, 0.010 * S, 0.003 * S, { face: '+z' }
  ));
  const thermoBox = markNamedPart(makeMesh('thermometer_recess_box', thermoBoxGeo, matWoodBack));
  thermoBox.position.set(0, L.thermoY, L.halfD + L.thermoD * 0.35);
  animGroup.add(thermoBox);
  thermoBoxGeo.dispose();

  const thermoScalePlateGeo = makeRoundedBox(L.thermoW - 0.022 * S, L.thermoH - 0.022 * S, 0.005 * S, 0.0015 * S, 1, 2.2);
  const thermoScalePlate = markNamedPart(makeMesh('thermometer_scale_plate', thermoScalePlateGeo, matDialBg));
  thermoScalePlate.position.set(0, L.thermoY, L.halfD + L.thermoD * 0.35 - 0.001 * S);
  animGroup.add(thermoScalePlate);
  thermoScalePlateGeo.dispose();

  const matThermoDecal = makeCanvasDecal('mat_thermometer_scale_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F3ECE0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B2F25';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    ctx2d.fillStyle = '#221C18';
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FAHR', w * 0.26, 36, 48);
    ctx2d.fillText('CENT', w * 0.74, 36, 48);

    ctx2d.strokeStyle = '#221C18';
    for (let i = 0; i <= 16; i++) {
      const y = 64 + (i * (h - 128)) / 16;
      const major = i % 2 === 0;
      ctx2d.lineWidth = major ? 3 : 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.36, y);
      ctx2d.lineTo(w * (major ? 0.22 : 0.28), y);
      ctx2d.moveTo(w * 0.64, y);
      ctx2d.lineTo(w * (major ? 0.78 : 0.72), y);
      ctx2d.stroke();
    }
  }, { width: 128, height: 512, roughness: 0.44, metalness: 0.06, transparent: false });

  mountSurfaceDecal('thermometer_scale_face', thermoScalePlate, matThermoDecal, [L.thermoW - 0.024 * S, L.thermoH - 0.024 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const tubeZ = L.halfD + L.thermoD * 0.62;
  const rTube = 0.0046 * S;
  const rBulb = 0.0095 * S;
  const tubeGeo = makeLatheProfile([
    [0, -L.thermoH * 0.36],
    [rTube, -L.thermoH * 0.36],
    [rTube, L.thermoH * 0.38],
    [0, L.thermoH * 0.39]
  ], 12);
  const thermoTube = markNamedPart(makeMesh('thermometer_glass_tube', tubeGeo, matGlass, false));
  thermoTube.position.set(0, L.thermoY, tubeZ);
  animGroup.add(thermoTube);
  tubeGeo.dispose();

  const colHeight = L.thermoH * (0.28 + pressureReading * 0.30);
  const colGeo = makeLatheProfile([
    [0, 0],
    [rTube * 0.56, 0],
    [rTube * 0.56, colHeight],
    [0, colHeight]
  ], 10);
  const thermoLiquid = markNamedPart(makeMesh('thermometer_liquid_column', colGeo, matLiquid, false));
  thermoLiquid.position.set(0, L.thermoY - L.thermoH * 0.34, tubeZ);
  animGroup.add(thermoLiquid);
  colGeo.dispose();

  const thermoBulb = markNamedPart(makeMesh('thermometer_bulb', new THREE.SphereGeometry(rBulb, 12, 10), matLiquid, false));
  thermoBulb.position.set(0, L.thermoY - L.thermoH * 0.35, tubeZ);
  animGroup.add(thermoBulb);

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.006 * S, 0.011 * S, 0.0018 * S, 1, 2.4));
  for (const [ci, cyOff] of [[1, 0.045 * S], [2, -0.042 * S]]) {
    const clip = makeMesh(`thermometer_clip_${ci}`, clipGeo, matBrass);
    clip.position.set(0, L.thermoY + cyOff, tubeZ - 0.002 * S);
    animGroup.add(clip);
  }
  clipGeo.dispose();

  // 4. Upper Hygrometer Dial (Structure Knob) OR Satinwood Rosette Medallion
  if (hasHygrometer) {
    const hygroPlateGeo = makeLatheProfile([
      [0, 0],
      [L.rHygro, 0],
      [L.rHygro, 0.008 * S],
      [0, 0.008 * S]
    ], 24);
    const hygroPlate = markNamedPart(makeMesh('hygrometer_dial_plate', hygroPlateGeo, matDialBg));
    hygroPlate.rotation.x = Math.PI / 2;
    hygroPlate.position.set(0, L.hygroY, L.dialPlateZ);
    animGroup.add(hygroPlate);
    hygroPlateGeo.dispose();

    const matHygroDecal = makeCanvasDecal('mat_hygrometer_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = w * 0.46;
      ctx2d.fillStyle = '#F3ECE0';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#2B241E';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.90, 0, Math.PI * 2);
      ctx2d.stroke();
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6;
        ctx2d.lineWidth = i % 3 === 0 ? 4 : 2;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * rad * 0.72, cy + Math.sin(a) * rad * 0.72);
        ctx2d.lineTo(cx + Math.cos(a) * rad * 0.90, cy + Math.sin(a) * rad * 0.90);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#1E1814';
      ctx2d.font = 'bold 24px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('DRY', cx + rad * 0.38, cy + 8, 56);
      ctx2d.fillText('DAMP', cx - rad * 0.36, cy + 8, 60);
    }, { width: 256, height: 256, roughness: 0.44, metalness: 0.06, clipCircle: true });

    mountSurfaceDecal('hygrometer_dial_face', hygroPlate, matHygroDecal, [L.rHygro * 1.78, L.rHygro * 1.78], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const hygroBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rHygro - 0.002 * S, 0],
      [L.rHygroOut, 0],
      [L.rHygroOut, 0.015 * S],
      [L.rHygro + 0.003 * S, 0.020 * S],
      [L.rHygro - 0.002 * S, 0.016 * S],
      [L.rHygro - 0.002 * S, 0]
    ], 24));
    const hygroBezel = markNamedPart(makeMesh('hygrometer_brass_bezel', hygroBezelGeo, matBrass));
    hygroBezel.rotation.x = Math.PI / 2;
    hygroBezel.position.set(0, L.hygroY, L.dialPlateZ);
    animGroup.add(hygroBezel);
    hygroBezelGeo.dispose();

    const hygroPivot = markNamedPart(mountPivotAtLocal('hygrometer_needle_pivot', animGroup, [0, L.hygroY, L.dialPlateZ + 0.014 * S], {
      role: 'hygrometer_needle',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-140, 140] }
    }));
    const hygroOffset = makeOffsetGroup(hygroPivot, 'hygrometer_needle_offset', { rot: [0, 0, (pressureReading - 0.5) * 1.8] });
    const hNeedleGeo = makeBeveledExtrude([
      [0, L.rHygro * 0.78],
      [0.0032 * S, 0],
      [0, -L.rHygro * 0.25],
      [-0.0032 * S, 0]
    ], 0.0022 * S, 0.0005 * S, { axis: 'z', bevelSegments: 1 });
    hygroOffset.add(makeMesh('hygrometer_needle', hNeedleGeo, matSteel));
    hNeedleGeo.dispose();

    const hygroGlassGeo = makeLatheProfile([
      [0, 0.005 * S],
      [L.rHygro * 0.65, 0.0035 * S],
      [L.rHygro + 0.001 * S, 0]
    ], 20);
    const hygroGlass = makeMesh('hygrometer_glass', hygroGlassGeo, matGlass, false);
    hygroGlass.rotation.x = Math.PI / 2;
    hygroGlass.position.set(0, L.hygroY, L.dialPlateZ + 0.018 * S);
    animGroup.add(hygroGlass);
    hygroGlassGeo.dispose();
  } else {
    const rosetteGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.036 * S, 0],
      [0.033 * S, 0.008 * S],
      [0.014 * S, 0.011 * S],
      [0, 0.012 * S]
    ], 20));
    const rosetteMesh = markNamedPart(makeMesh('crest_inlay_rosette', rosetteGeo, matInlay));
    rosetteMesh.rotation.x = Math.PI / 2;
    rosetteMesh.position.set(0, L.hygroY, L.halfD + 0.002 * S);
    animGroup.add(rosetteMesh);
    rosetteGeo.dispose();

    const bossMesh = makeMesh('crest_rosette_boss', new THREE.SphereGeometry(0.010 * S, 10, 8), matBrass);
    bossMesh.position.set(0, L.hygroY, L.halfD + 0.013 * S);
    animGroup.add(bossMesh);
  }

  // 5. Lower Spirit Level Plaque & Glowing Vial
  const spiritFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.spiritW, L.spiritH, 0.018 * S, 0.008 * S, 0.008 * S, 0.003 * S, { face: '+z' }
  ));
  const spiritFrame = markNamedPart(makeMesh('spirit_level_frame', spiritFrameGeo, matBrass));
  spiritFrame.position.set(0, L.spiritY, L.halfD + 0.007 * S);
  animGroup.add(spiritFrame);
  spiritFrameGeo.dispose();

  const vialLen = L.spiritW - 0.026 * S;
  const vialGeo = makeLatheProfile([
    [0, -vialLen * 0.5],
    [0.0065 * S, -vialLen * 0.5],
    [0.0065 * S, vialLen * 0.5],
    [0, vialLen * 0.5]
  ], 12);
  const vialMesh = markNamedPart(makeMesh('spirit_level_vial', vialGeo, matLiquid, false));
  vialMesh.rotation.z = -Math.PI / 2;
  vialMesh.position.set(0, L.spiritY, L.halfD + 0.012 * S);
  animGroup.add(vialMesh);
  vialGeo.dispose();

  // Bottom turned brass finial drop
  const botFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.011 * S, -0.010 * S],
    [0.016 * S, -0.022 * S],
    [0.008 * S, -0.036 * S],
    [0, -0.044 * S]
  ], 16));
  const botFinial = markNamedPart(makeMesh('bottom_brass_finial', botFinialGeo, matBrass));
  botFinial.position.set(0, L.bottomTipY + 0.006 * S, 0);
  animGroup.add(botFinial);
  botFinialGeo.dispose();

  // 6. Top Crown: Broken Swan-Neck Pediment + Brass Urn Finial OR Georgian Arched Cap
  let topSocketY = L.crestTopY + 0.052 * S;
  if (hasSwanPediment) {
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const scrollPts = [
        [sx * 0.082 * S, 0.402 * S, 0],
        [sx * 0.092 * S, 0.448 * S, 0],
        [sx * 0.072 * S, 0.495 * S, 0],
        [sx * 0.040 * S, 0.522 * S, 0],
        [sx * 0.028 * S, 0.498 * S, 0]
      ];
      const scrollGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        scrollPts,
        [0.016 * S, 0.015 * S, 0.014 * S, 0.013 * S, 0.011 * S],
        18, 10, { profile: 'd_trim', normalHint: [0, 0, 1] }
      ));
      const scrollMesh = markNamedPart(makeMesh(`pediment_scroll_${sideTag}`, scrollGeo, matWood));
      animGroup.add(scrollMesh);
      scrollGeo.dispose();

      const tipRosette = makeMesh(`pediment_rosette_${sideTag}`, new THREE.SphereGeometry(0.013 * S, 10, 8), matBrass);
      tipRosette.position.set(sx * 0.028 * S, 0.498 * S, 0.008 * S);
      animGroup.add(tipRosette);
    }

    const urnGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.018 * S, 0],
      [0.016 * S, 0.012 * S],
      [0.009 * S, 0.022 * S],
      [0.021 * S, 0.046 * S],
      [0.018 * S, 0.068 * S],
      [0.010 * S, 0.080 * S],
      [0.013 * S, 0.088 * S],
      [0.005 * S, 0.098 * S],
      [0, 0.106 * S]
    ], 18));
    const urnFinial = markNamedPart(makeMesh('pediment_urn_finial', urnGeo, matBrass));
    urnFinial.position.set(0, L.crestTopY - 0.008 * S, 0);
    animGroup.add(urnFinial);
    urnGeo.dispose();
    topSocketY = L.crestTopY + 0.098 * S;
  } else {
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.116 * S, 0.020 * S, L.caseDepth + 0.012 * S, 0.006 * S, 1, 2.6));
    const capMesh = markNamedPart(makeMesh('crest_georgian_cap', capGeo, matWoodBack));
    capMesh.position.set(0, L.crestTopY + 0.002 * S, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    const ballGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.015 * S, 0],
      [0.008 * S, 0.010 * S],
      [0.016 * S, 0.026 * S],
      [0.012 * S, 0.038 * S],
      [0, 0.044 * S]
    ], 16));
    const ballFinial = markNamedPart(makeMesh('crest_ball_finial', ballGeo, matBrass));
    ballFinial.position.set(0, L.crestTopY + 0.010 * S, 0);
    animGroup.add(ballFinial);
    ballGeo.dispose();
    topSocketY = L.crestTopY + 0.054 * S;
  }

  // Sockets & Analytical Collider
  addSocket('wall_mount', animGroup, [0, 0.36 * S, -L.halfD - L.backThick - 0.004 * S], [0, Math.PI, 0], {
    provides: 'prop_small'
  });
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_barometer_body',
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