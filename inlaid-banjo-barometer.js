// Asset: inlaid_banjo_barometer | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Georgian inlaid mahogany wheel (banjo) barometer with articulated pressure & reference needles,
// recessed mercury thermometer, convex bull's-eye mirror, spirit level, and optional hygrometer.

export const meta = {
  id: 'inlaid_banjo_barometer',
  name: 'Inlaid Banjo Barometer',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'weather_instrument', 'rotary_dial', 'customizable_colorway'],
  sceneTags: ['barometer', 'antique', 'victorian', 'georgian', 'marquetry', 'instrument', 'wall_prop', 'retro_tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 34, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall contact anchor for flush mounting on interior walls or paneling',
    dial_light_fx: 'Upper bezel lamp filament origin for optional warm ambient glow VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'georgian_mahogany',
      options: ['georgian_mahogany', 'walnut_brass', 'ebonized_regency']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barometerHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.98,
      min: 0.78,
      max: 1.18,
      step: 0.04
    },
    pedimentStyle: {
      type: 'select',
      group: 'structure',
      default: 'swan_neck',
      options: ['swan_neck', 'arched_crown', 'gable_scroll']
    },
    hasHygrometer: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressureReading: {
      type: 'number',
      group: 'state',
      default: 0.62,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
        colorway: 'georgian_mahogany',
        accentColor: '',
        barometerHeight: 0.98,
        pedimentStyle: 'swan_neck',
        hasHygrometer: true,
        pressureReading: 0.62,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Cottage Barometer',
      values: {
        colorway: 'walnut_brass',
        accentColor: '',
        barometerHeight: 0.78,
        pedimentStyle: 'arched_crown',
        hasHygrometer: false,
        pressureReading: 0.45,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Drawing-Room Banjo',
      values: {
        colorway: 'georgian_mahogany',
        accentColor: '',
        barometerHeight: 1.18,
        pedimentStyle: 'swan_neck',
        hasHygrometer: true,
        pressureReading: 0.85,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Storm-Watch Illuminated',
      values: {
        colorway: 'walnut_brass',
        accentColor: '#FF9E2C',
        barometerHeight: 1.02,
        pedimentStyle: 'gable_scroll',
        hasHygrometer: true,
        pressureReading: 0.15,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Ebonized Regency Gable',
      values: {
        colorway: 'ebonized_regency',
        accentColor: '#E6B84C',
        barometerHeight: 0.90,
        pedimentStyle: 'gable_scroll',
        hasHygrometer: false,
        pressureReading: 0.72,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'antique_mantel_clock',
    'brass_wall_sconce_lamp',
    'mahogany_hall_console_table',
    'brass_orrery_instrument'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['georgian_mahogany', 'walnut_brass', 'ebonized_regency'], 'georgian_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barometerHeight = clamp(options.barometerHeight, 0.78, 1.18, 0.98);
  const pedimentStyle = pick(options.pedimentStyle, ['swan_neck', 'arched_crown', 'gable_scroll'], 'swan_neck');
  const hasHygrometer = options.hasHygrometer !== undefined ? Boolean(options.hasHygrometer) : true;
  const pressureReading = clamp(options.pressureReading, 0.0, 1.0, 0.62);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barometerHeight, pedimentStyle, hasHygrometer, pressureReading, nightMode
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
    georgian_mahogany: {
      wood: '#7A3B22',
      woodDark: '#472113',
      inlay: '#DFC08A',
      brass: '#D4A24C',
      silver: '#DDD9CE',
      steel: '#263850',
      mercury: '#C93B4B',
      lamp: '#FF9E2C'
    },
    walnut_brass: {
      wood: '#6E4F34',
      woodDark: '#3F2B1B',
      inlay: '#E5CFA0',
      brass: '#C9963E',
      silver: '#E2DEC9',
      steel: '#2E3B4A',
      mercury: '#B8333E',
      lamp: '#FFB04A'
    },
    ebonized_regency: {
      wood: '#33363D',
      woodDark: '#202328',
      inlay: '#D8B46A',
      brass: '#E2B454',
      silver: '#D6D9DE',
      steel: '#1E2C40',
      mercury: '#D43F4E',
      lamp: '#FFAA3B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.georgian_mahogany;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = barometerHeight / 0.98;
  const totalH = barometerHeight;
  const caseH = totalH * 0.875;
  const caseW = totalH * 0.295;
  const neckW = caseW * 0.435;
  const caseD = 0.058 * S;
  const zFront = caseD * 0.5;
  const zBack = -caseD * 0.5;

  const dialY = caseH * 0.285;
  const rDrum = caseW * 0.50;
  const rDial = rDrum * 0.72;
  const rBezel = rDial * 1.11;
  const dialFaceZ = zFront + 0.008 * S;

  const mirrorY = caseH * 0.485;
  const rMirror = neckW * 0.26;

  const thermoY = caseH * 0.665;
  const thermoW = neckW * 0.54;
  const thermoH = caseH * 0.21;
  const thermoD = 0.022 * S;

  const hygroY = caseH * 0.845;
  const rHygro = neckW * 0.29;

  const levelY = caseH * 0.068;
  const levelW = caseW * 0.34;
  const levelH = 0.036 * S;

  const L = strictLayout({
    S, totalH, caseH, caseW, neckW, caseD, zFront, zBack,
    dialY, rDrum, rDial, rBezel, dialFaceZ,
    mirrorY, rMirror,
    thermoY, thermoW, thermoH, thermoD,
    hygroY, rHygro,
    levelY, levelW, levelH,
    hasHygrometer
  });

  const matWood = makeMat('mat_barometer_wood', 'wood_natural', {
    color: pal.wood,
    roughness: Math.max(0.64, roleProfile.roughnessLadder.fabricOrWood - 0.06),
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    normalScale: 0.32
  });
  const matWoodDark = makeMat('mat_barometer_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    normalScale: 0.38
  });
  const matInlay = makeMat('mat_barometer_inlay', 'secondary_trim', {
    color: pal.inlay,
    roughness: 0.54,
    metalness: 0.04
  });
  const matBrass = makeMat('mat_barometer_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSilver = makeMat('mat_barometer_silver', 'secondary_trim', {
    color: pal.silver,
    roughness: 0.32,
    metalness: 0.46,
    hdrMetalness: 0.78
  });
  const matSteel = makeMat('mat_barometer_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matMercury = makeMat('mat_barometer_mercury', 'primary_surface', {
    color: pal.mercury,
    roughness: 0.14,
    metalness: 0.12
  });
  const matLevelFluid = makeMat('mat_barometer_level_fluid', 'primary_surface', {
    color: '#6BBF59',
    roughness: 0.16,
    metalness: 0.10
  });
  const matMirror = makeMat('mat_barometer_mirror', 'metal_hardware', {
    color: '#D2DCE6',
    roughness: 0.10,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_barometer_glass', 'glass_clear', {
    color: '#DDF2FA',
    roughness: 0.08,
    metalness: 0.10,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLampGlow = makeMat('mat_barometer_lamp_glow', 'emissive_core', {
    color: lampHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: lampHex,
    emissiveIntensity: nightMode ? 1.55 : 0.08,
    dayEmissive: lampHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: lampHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.georgian_mahogany;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_barometer_wood) matByName.mat_barometer_wood.color.set(p.wood);
    if (matByName.mat_barometer_wood_dark) matByName.mat_barometer_wood_dark.color.set(p.woodDark);
    if (matByName.mat_barometer_inlay) matByName.mat_barometer_inlay.color.set(p.inlay);
    if (matByName.mat_barometer_brass) matByName.mat_barometer_brass.color.set(p.brass);
    if (matByName.mat_barometer_silver) matByName.mat_barometer_silver.color.set(p.silver);
    if (matByName.mat_barometer_steel) matByName.mat_barometer_steel.color.set(p.steel);
    if (matByName.mat_barometer_mercury) matByName.mat_barometer_mercury.color.set(p.mercury);
    if (matByName.mat_barometer_lamp_glow) {
      matByName.mat_barometer_lamp_glow.color.set(lHex);
      setDayEmissive(matByName.mat_barometer_lamp_glow, lHex, 0.08);
      setNightEmissive(matByName.mat_barometer_lamp_glow, lHex, 1.55);
    }
  });

  // ---- 1. Primary Sculpted Banjo Case Silhouette ----
  const halfProfile = [
    [0.0, 0.0],
    [L.caseW * 0.16, L.caseH * 0.018],
    [L.caseW * 0.28, L.caseH * 0.060],
    [L.caseW * 0.34, L.caseH * 0.115],
    [L.caseW * 0.44, L.caseH * 0.175],
    [L.caseW * 0.50, L.caseH * 0.255],
    [L.caseW * 0.50, L.caseH * 0.315],
    [L.caseW * 0.44, L.caseH * 0.390],
    [L.caseW * 0.30, L.caseH * 0.445],
    [L.neckW * 0.48, L.caseH * 0.495],
    [L.neckW * 0.50, L.caseH * 0.580],
    [L.neckW * 0.52, L.caseH * 0.720],
    [L.neckW * 0.56, L.caseH * 0.840],
    [L.neckW * 0.62, L.caseH * 0.935],
    [L.neckW * 0.52, L.caseH * 0.985],
    [0.0, L.caseH]
  ];
  const banjoPts = [];
  for (let i = 0; i < halfProfile.length; i++) {
    banjoPts.push([halfProfile[i][0], halfProfile[i][1]]);
  }
  for (let i = halfProfile.length - 2; i >= 1; i--) {
    banjoPts.push([-halfProfile[i][0], halfProfile[i][1]]);
  }

  const caseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(banjoPts, L.caseD, 0.011 * S, {
    axis: 'z',
    cornerRadius: 0.010 * S,
    cornerSegments: 2,
    bevelSegments: 2,
    smoothBevel: true
  }));
  const caseMesh = markNamedPart(makeMesh('barometer_case_body', caseGeo, matWood));
  caseMesh.position.set(0, 0, 0);
  animGroup.add(caseMesh);
  caseGeo.dispose();

  // ---- 2. Sculpted Boxwood Stringing Piping & Marquetry Inlay ----
  for (const [sideIdx, sgn] of [[-1, -1], [1, 1]]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pipingPts = [];
    for (let i = 1; i < halfProfile.length - 1; i++) {
      pipingPts.push([sgn * halfProfile[i][0] * 0.87, halfProfile[i][1], L.zFront + 0.0025 * S]);
    }
    const pipeGeo = makeTaperedTube(pipingPts, 0.0038 * S, 24, 6, {
      profile: 'd_trim',
      aspect: 0.85,
      normalHint: [0, 0, 1]
    });
    const pipeMesh = makeMesh(`inlay_stringing_${tag}`, pipeGeo, matInlay);
    animGroup.add(pipeMesh);
    pipeGeo.dispose();

    const lozengeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0.022 * S], [0.013 * S, 0], [0, -0.022 * S], [-0.013 * S, 0]],
      0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }
    ));
    const lozenge = makeMesh(`inlay_diamond_${tag}`, lozengeGeo, matInlay);
    lozenge.position.set(sgn * (L.caseW * 0.29), L.caseH * 0.42, L.zFront + 0.002 * S);
    animGroup.add(lozenge);
    lozengeGeo.dispose();
  }

  const matShellInlay = makeCanvasDecal('mat_marquetry_shell_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#5D2E18';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E8CE96';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    const petals = 12;
    for (let i = 0; i < petals; i++) {
      const a0 = (i / petals) * Math.PI * 2;
      const a1 = ((i + 0.72) / petals) * Math.PI * 2;
      ctx2d.fillStyle = i % 2 === 0 ? '#E6C98C' : '#B98242';
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.arc(cx, cy, r * 0.86, a0, a1);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#472113';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.24, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#F2DBA5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.48, metalness: 0.06 });

  const makeInlayMedallion = (name, yPos, rMed) => {
    const discGeo = makeLatheProfile([
      [0, 0], [rMed, 0], [rMed, 0.004 * S], [rMed * 0.92, 0.006 * S], [0, 0.006 * S]
    ], 18);
    const disc = makeMesh(name, discGeo, matInlay);
    disc.rotation.x = Math.PI * 0.5;
    disc.position.set(0, yPos, L.zFront - 0.001 * S);
    animGroup.add(disc);
    discGeo.dispose();

    mountSurfaceDecal(`${name}_decal`, disc, matShellInlay, [rMed * 1.72, rMed * 1.72], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  };
  makeInlayMedallion('inlay_patera_mid', L.caseH * 0.545, 0.024 * S);
  if (!L.hasHygrometer) {
    makeInlayMedallion('inlay_patera_upper', L.hygroY, L.rHygro * 0.96);
  }

  // ---- 3. Pediment & Brass Finial (Structure Knob) ----
  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.neckW * 1.38, 0.026 * S, L.caseD + 0.016 * S, 0.006 * S, 2, 2.5));
  const corniceMesh = markNamedPart(makeMesh('pediment_cornice', corniceGeo, matWoodDark));
  corniceMesh.position.set(0, L.caseH - 0.004 * S, 0.004 * S);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.018 * S, 0.010 * S],
    [0.010 * S, 0.022 * S],
    [0.022 * S, 0.044 * S],
    [0.020 * S, 0.062 * S],
    [0.010 * S, 0.078 * S],
    [0.005 * S, 0.094 * S],
    [0.008 * S, 0.102 * S],
    [0, 0.114 * S]
  ], 16));
  const finialMesh = markNamedPart(makeMesh('pediment_brass_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.caseH + 0.004 * S, 0.004 * S);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  if (pedimentStyle === 'swan_neck') {
    const rosetteGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.017 * S, 0.007 * S], [0.011 * S, 0.012 * S], [0, 0.013 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const scrollPts = [
        [sgn * L.neckW * 0.64, L.caseH + 0.002 * S, 0.004 * S],
        [sgn * L.neckW * 0.54, L.caseH + 0.048 * S, 0.004 * S],
        [sgn * L.neckW * 0.34, L.caseH + 0.088 * S, 0.004 * S],
        [sgn * L.neckW * 0.21, L.caseH + 0.072 * S, 0.004 * S]
      ];
      const scrollGeo = bakeConvexEdgeHighlight(makeTaperedTube(scrollPts, [0.016 * S, 0.014 * S, 0.012 * S, 0.010 * S], 16, 8, {
        profile: 'rect',
        aspect: 1.4,
        normalHint: [0, 0, 1]
      }));
      const scroll = makeMesh(`pediment_swan_scroll_${tag}`, scrollGeo, matWood);
      animGroup.add(scroll);
      scrollGeo.dispose();

      const rosette = makeMesh(`pediment_rosette_${tag}`, rosetteGeo, matBrass);
      rosette.rotation.x = Math.PI * 0.5;
      rosette.position.set(sgn * L.neckW * 0.21, L.caseH + 0.072 * S, 0.018 * S);
      animGroup.add(rosette);
    }
    rosetteGeo.dispose();
  } else if (pedimentStyle === 'arched_crown') {
    const archPts = [];
    const segs = 12;
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI;
      archPts.push([Math.cos(a) * L.neckW * 0.62, Math.sin(a) * 0.072 * S]);
    }
    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.caseD + 0.008 * S, 0.008 * S, {
      axis: 'z',
      bevelSegments: 2
    }));
    const archMesh = makeMesh('pediment_arched_hood', archGeo, matWood);
    archMesh.position.set(0, L.caseH + 0.004 * S, 0.002 * S);
    animGroup.add(archMesh);
    archGeo.dispose();
  } else {
    const gablePts = [
      [-L.neckW * 0.68, 0],
      [L.neckW * 0.68, 0],
      [L.neckW * 0.16, 0.088 * S],
      [-L.neckW * 0.16, 0.088 * S]
    ];
    const gableGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gablePts, L.caseD + 0.006 * S, 0.008 * S, {
      axis: 'z',
      bevelSegments: 2
    }));
    const gableMesh = makeMesh('pediment_gable_crown', gableGeo, matWood);
    gableMesh.position.set(0, L.caseH + 0.004 * S, 0.002 * S);
    animGroup.add(gableMesh);
    gableGeo.dispose();

    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.030 * S, 0.036 * S, 0.005 * S, 1, 2.5));
    const plinth = makeMesh('pediment_finial_plinth', plinthGeo, matWoodDark);
    plinth.position.set(0, L.caseH + 0.082 * S, 0.004 * S);
    animGroup.add(plinth);
    plinthGeo.dispose();
    finialMesh.position.y = L.caseH + 0.094 * S;
  }

  // ---- 4. Main Wheel Barometer Dial, Articulated Needles & Glass ----
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rDial * 0.96, 0],
    [L.rBezel, 0],
    [L.rBezel * 1.02, 0.012 * S],
    [L.rBezel * 0.99, 0.026 * S],
    [L.rDial * 0.98, 0.032 * S],
    [L.rDial * 0.94, 0.026 * S],
    [L.rDial * 0.96, 0]
  ], 28));
  const bezelMesh = markNamedPart(makeMesh('barometer_main_bezel', bezelGeo, matBrass));
  bezelMesh.rotation.x = Math.PI * 0.5;
  bezelMesh.position.set(0, L.dialY, L.zFront - 0.004 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const dialPlateGeo = makeLatheProfile([
    [0, 0],
    [L.rDial * 0.98, 0],
    [L.rDial * 0.98, 0.010 * S],
    [0, 0.010 * S]
  ], 28);
  const dialPlate = markNamedPart(makeMesh('barometer_dial_plate', dialPlateGeo, matSilver));
  dialPlate.rotation.x = Math.PI * 0.5;
  dialPlate.position.set(0, L.dialY, L.zFront - 0.002 * S);
  animGroup.add(dialPlate);
  dialPlateGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_barometer_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.47;
    ctx2d.fillStyle = '#E6E2D5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#2A2722';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.94, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i <= 40; i++) {
      const frac = i / 40;
      const ang = (-225 + frac * 270) * (Math.PI / 180);
      const isMajor = i % 10 === 0;
      const isMid = i % 5 === 0;
      const r0 = r * (isMajor ? 0.78 : isMid ? 0.83 : 0.87);
      const r1 = r * 0.94;
      ctx2d.strokeStyle = '#1E1C19';
      ctx2d.lineWidth = isMajor ? 4 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#1A1816';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const labels = [
      ['STORMY', -195],
      ['RAIN', -145],
      ['CHANGE', -90],
      ['FAIR', -35],
      ['VERY DRY', 15]
    ];
    for (const [txt, deg] of labels) {
      const rad = deg * (Math.PI / 180);
      ctx2d.save();
      ctx2d.translate(cx + Math.cos(rad) * r * 0.62, cy + Math.sin(rad) * r * 0.62);
      ctx2d.rotate(rad + Math.PI * 0.5);
      ctx2d.fillText(txt, 0, 0, 120);
      ctx2d.restore();
    }

    // Center engraved sunburst rose
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      ctx2d.strokeStyle = i % 2 === 0 ? '#6E5A38' : '#2C2822';
      ctx2d.lineWidth = 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.28, cy + Math.sin(a) * r * 0.28);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2B2620';
    ctx2d.font = 'bold 20px serif';
    ctx2d.fillText('BAROMETER', cx, cy + r * 0.44, 170);
    ctx2d.font = '16px serif';
    ctx2d.fillText('LONDON', cx, cy + r * 0.56, 130);
  }, { size: 512, clipCircle: true, roughness: 0.34, metalness: 0.22 });

  mountSurfaceDecal('barometer_dial_decal', dialPlate, matDialDecal, [L.rDial * 1.78, L.rDial * 1.78], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Articulated pressure needle (Zeroed Rest Pose -> preview reading sunk into offset group)
  const needleAngleZ = (0.5 - pressureReading) * 2.15;
  const needlePivot = markNamedPart(mountPivotAtLocal('needle_pivot', animGroup, [0, L.dialY, L.dialFaceZ + 0.011 * S], {
    role: 'barometer_needle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-135, 135] }
  }));
  const needleOffset = makeOffsetGroup(needlePivot, 'needle_reading_offset', { rot: [0, 0, needleAngleZ] });

  const needleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, L.rDial * 0.80],
    [0.0055 * S, L.rDial * 0.58],
    [0.0032 * S, 0.008 * S],
    [0.0085 * S, 0],
    [0.0045 * S, -L.rDial * 0.24],
    [0, -L.rDial * 0.32],
    [-0.0045 * S, -L.rDial * 0.24],
    [-0.0085 * S, 0],
    [-0.0032 * S, 0.008 * S],
    [-0.0055 * S, L.rDial * 0.58]
  ], 0.004 * S, 0.001 * S, { axis: 'z', bevelSegments: 1 }));
  const needleMesh = markNamedPart(makeMesh('barometer_pressure_needle', needleGeo, matSteel));
  needleOffset.add(needleMesh);
  needleGeo.dispose();

  // Articulated brass reference hand + external setting knob
  const refAngleZ = needleAngleZ + 0.34;
  const setHandPivot = markNamedPart(mountPivotAtLocal('set_hand_pivot', animGroup, [0, L.dialY, L.dialFaceZ + 0.017 * S], {
    role: 'reference_hand',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const setHandOffset = makeOffsetGroup(setHandPivot, 'set_hand_offset', { rot: [0, 0, refAngleZ] });

  const refHandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, L.rDial * 0.72],
    [0.0036 * S, 0.006 * S],
    [0.006 * S, -0.006 * S],
    [0, -0.014 * S],
    [-0.006 * S, -0.006 * S],
    [-0.0036 * S, 0.006 * S]
  ], 0.003 * S, 0.0008 * S, { axis: 'z', bevelSegments: 1 }));
  const refHandMesh = makeMesh('barometer_reference_hand', refHandGeo, matBrass);
  setHandOffset.add(refHandMesh);
  refHandGeo.dispose();

  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.0045 * S, 0],
    [0.0045 * S, 0.018 * S],
    [0.011 * S, 0.020 * S],
    [0.012 * S, 0.026 * S],
    [0.009 * S, 0.030 * S],
    [0, 0.031 * S]
  ], 14));
  const knobMesh = markNamedPart(makeMesh('barometer_setting_knob', knobGeo, matBrass));
  knobMesh.rotation.x = Math.PI * 0.5;
  knobMesh.position.set(0, 0, 0.001 * S);
  setHandOffset.add(knobMesh);
  knobGeo.dispose();

  // Domed glass crystal over main dial
  const glassGeo = makeLatheProfile([
    [0, 0.009 * S],
    [L.rDial * 0.45, 0.007 * S],
    [L.rDial * 0.80, 0.003 * S],
    [L.rDial * 0.96, 0],
    [L.rDial * 0.96, -0.002 * S],
    [L.rDial * 0.80, 0.001 * S],
    [L.rDial * 0.45, 0.005 * S],
    [0, 0.007 * S]
  ], 24);
  const dialGlass = markNamedPart(makeMesh('barometer_dial_glass', glassGeo, matGlass, false));
  dialGlass.rotation.x = Math.PI * 0.5;
  dialGlass.position.set(0, L.dialY, L.zFront + 0.026 * S);
  animGroup.add(dialGlass);
  glassGeo.dispose();

  // Miniature antique brass dial reading lamp (localized nightEmissive focal accent)
  const lampHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.020 * S, 0.036 * S, 0.006 * S, 2, 2.4));
  const lampHood = markNamedPart(makeMesh('barometer_dial_lamp_hood', lampHoodGeo, matBrass));
  lampHood.position.set(0, L.dialY + L.rBezel + 0.012 * S, L.zFront + 0.022 * S);
  animGroup.add(lampHood);
  lampHoodGeo.dispose();

  const lampArmGeo = makeRoundedBox(0.014 * S, 0.016 * S, 0.028 * S, 0.003 * S, 1, 2.4);
  const lampArm = makeMesh('barometer_dial_lamp_arm', lampArmGeo, matBrass);
  lampArm.position.set(0, L.dialY + L.rBezel + 0.014 * S, L.zFront + 0.004 * S);
  animGroup.add(lampArm);
  lampArmGeo.dispose();

  const lampBulbGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0.002 * S], [0.009 * S, 0.010 * S], [0, 0.012 * S]
  ], 10);
  const lampBulb = markNamedPart(makeMesh('barometer_dial_lamp_bulb', lampBulbGeo, matLampGlow, false));
  lampBulb.rotation.z = Math.PI * 0.5;
  lampBulb.position.set(0.006 * S, L.dialY + L.rBezel + 0.002 * S, L.zFront + 0.024 * S);
  animGroup.add(lampBulb);
  lampBulbGeo.dispose();

  // ---- 5. Convex Butler's Bull's-Eye Mirror ----
  const mirrorBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rMirror * 0.90, 0],
    [L.rMirror * 1.24, 0],
    [L.rMirror * 1.24, 0.012 * S],
    [L.rMirror * 0.94, 0.016 * S],
    [L.rMirror * 0.90, 0]
  ], 20));
  const mirrorBezel = markNamedPart(makeMesh('bulls_eye_mirror_bezel', mirrorBezelGeo, matBrass));
  mirrorBezel.rotation.x = Math.PI * 0.5;
  mirrorBezel.position.set(0, L.mirrorY, L.zFront - 0.002 * S);
  animGroup.add(mirrorBezel);
  mirrorBezelGeo.dispose();

  const mirrorGlassGeo = makeLatheProfile([
    [0, 0],
    [L.rMirror * 0.94, 0],
    [L.rMirror * 0.94, 0.006 * S],
    [L.rMirror * 0.55, 0.013 * S],
    [0, 0.016 * S]
  ], 20);
  const mirrorGlass = makeMesh('bulls_eye_mirror_glass', mirrorGlassGeo, matMirror);
  mirrorGlass.rotation.x = Math.PI * 0.5;
  mirrorGlass.position.set(0, L.mirrorY, L.zFront + 0.002 * S);
  animGroup.add(mirrorGlass);
  mirrorGlassGeo.dispose();

  // ---- 6. Recessed Mercury Thermometer Box ----
  const thermoBoxGeo = makeRecessedPanel(L.thermoW, L.thermoH, L.thermoD, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' });
  const thermoBox = markNamedPart(makeMesh('thermometer_recessed_box', thermoBoxGeo, matWoodDark));
  thermoBox.position.set(0, L.thermoY, L.zFront + L.thermoD * 0.25);
  animGroup.add(thermoBox);
  thermoBoxGeo.dispose();

  const thermoPlateGeo = makeRoundedBox(L.thermoW - 0.018 * S, L.thermoH - 0.018 * S, 0.004 * S, 0.002 * S, 1, 2.2);
  const thermoPlate = makeMesh('thermometer_scale_plate', thermoPlateGeo, matSilver);
  thermoPlate.position.set(0, L.thermoY, L.zFront + 0.004 * S);
  animGroup.add(thermoPlate);
  thermoPlateGeo.dispose();

  const matThermoDecal = makeCanvasDecal('mat_thermometer_scale_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E5E0D2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#332E28';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E1C1A';
    ctx2d.font = 'bold 18px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FAHR', w * 0.25, 34, w * 0.40);
    ctx2d.fillText('CELS', w * 0.75, 34, w * 0.40);
    for (let i = 0; i <= 14; i++) {
      const y = 60 + i * ((h - 110) / 14);
      const maj = i % 2 === 0;
      ctx2d.strokeStyle = '#24201C';
      ctx2d.lineWidth = maj ? 3 : 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(20, y);
      ctx2d.lineTo(maj ? w * 0.38 : w * 0.32, y);
      ctx2d.moveTo(w - 20, y);
      ctx2d.lineTo(maj ? w * 0.62 : w * 0.68, y);
      ctx2d.stroke();
    }
  }, { width: 128, height: 384, roughness: 0.36, metalness: 0.20 });

  mountSurfaceDecal('thermometer_scale_decal', thermoPlate, matThermoDecal, [L.thermoW - 0.022 * S, L.thermoH - 0.022 * S], {
    face: '+z',
    surfaceOffset: 0.0042 * S,
    parent: animGroup
  });

  const bulbGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
  const bulbMesh = makeMesh('thermometer_mercury_bulb', bulbGeo, matMercury);
  bulbMesh.position.set(0, L.thermoY - L.thermoH * 0.34, L.zFront + 0.011 * S);
  animGroup.add(bulbMesh);
  bulbGeo.dispose();

  const colH = L.thermoH * (0.36 + pressureReading * 0.24);
  const colGeo = makeLatheProfile([
    [0, 0], [0.0032 * S, 0], [0.0032 * S, colH], [0, colH]
  ], 8);
  const colMesh = makeMesh('thermometer_mercury_column', colGeo, matMercury);
  colMesh.position.set(0, L.thermoY - L.thermoH * 0.34, L.zFront + 0.011 * S);
  animGroup.add(colMesh);
  colGeo.dispose();

  const tubeGeo = makeLatheProfile([
    [0, 0], [0.0055 * S, 0], [0.0055 * S, L.thermoH * 0.72], [0, L.thermoH * 0.72]
  ], 10);
  const tubeMesh = makeMesh('thermometer_glass_tube', tubeGeo, matGlass, false);
  tubeMesh.position.set(0, L.thermoY - L.thermoH * 0.34, L.zFront + 0.011 * S);
  animGroup.add(tubeMesh);
  tubeGeo.dispose();

  const strapGeo = makeRoundedBox(0.020 * S, 0.007 * S, 0.009 * S, 0.002 * S, 1, 2.2);
  for (const [si, sy] of [[1, L.thermoY - L.thermoH * 0.14], [2, L.thermoY + L.thermoH * 0.22]]) {
    const strap = makeMesh(`thermometer_strap_${si}`, strapGeo, matBrass);
    strap.position.set(0, sy, L.zFront + 0.011 * S);
    animGroup.add(strap);
  }
  strapGeo.dispose();

  // ---- 7. Optional Upper Hygrometer Dial (Structure Knob) ----
  if (L.hasHygrometer) {
    const hBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rHygro * 0.88, 0],
      [L.rHygro * 1.18, 0],
      [L.rHygro * 1.18, 0.012 * S],
      [L.rHygro * 0.92, 0.017 * S],
      [L.rHygro * 0.88, 0]
    ], 20));
    const hBezel = markNamedPart(makeMesh('hygrometer_bezel', hBezelGeo, matBrass));
    hBezel.rotation.x = Math.PI * 0.5;
    hBezel.position.set(0, L.hygroY, L.zFront - 0.002 * S);
    animGroup.add(hBezel);
    hBezelGeo.dispose();

    const hPlateGeo = makeLatheProfile([
      [0, 0], [L.rHygro * 0.90, 0], [L.rHygro * 0.90, 0.007 * S], [0, 0.007 * S]
    ], 20);
    const hPlate = makeMesh('hygrometer_dial_plate', hPlateGeo, matSilver);
    hPlate.rotation.x = Math.PI * 0.5;
    hPlate.position.set(0, L.hygroY, L.zFront - 0.001 * S);
    animGroup.add(hPlate);
    hPlateGeo.dispose();

    const matHygroDecal = makeCanvasDecal('mat_hygrometer_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const r = w * 0.46;
      ctx2d.fillStyle = '#E6E2D5';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#2A2722';
      ctx2d.lineWidth = 4;
      ctx2d.stroke();
      ctx2d.fillStyle = '#1E1B18';
      ctx2d.font = 'bold 26px serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('DAMP', cx - r * 0.42, cy + 8, 72);
      ctx2d.fillText('DRY', cx + r * 0.42, cy + 8, 72);
      ctx2d.font = 'bold 18px serif';
      ctx2d.fillText('HYGRO', cx, cy + r * 0.52, 96);
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.20 });

    mountSurfaceDecal('hygrometer_dial_decal', hPlate, matHygroDecal, [L.rHygro * 1.62, L.rHygro * 1.62], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const hygroPivot = markNamedPart(mountPivotAtLocal('hygro_needle_pivot', animGroup, [0, L.hygroY, L.zFront + 0.012 * S], {
      role: 'hygrometer_needle',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-90, 90] }
    }));
    const hygroOffset = makeOffsetGroup(hygroPivot, 'hygro_needle_offset', { rot: [0, 0, (pressureReading - 0.5) * 1.2] });
    const hNeedleGeo = makeRoundedBox(0.0035 * S, L.rHygro * 1.15, 0.0025 * S, 0.001 * S, 1, 2.2);
    const hNeedle = makeMesh('hygrometer_needle', hNeedleGeo, matSteel);
    hNeedle.position.set(0, L.rHygro * 0.18, 0);
    hygroOffset.add(hNeedle);
    hNeedleGeo.dispose();

    const hGlassGeo = makeLatheProfile([
      [0, 0.004 * S], [L.rHygro * 0.90, 0], [L.rHygro * 0.90, -0.0015 * S], [0, 0.0025 * S]
    ], 16);
    const hGlass = makeMesh('hygrometer_glass', hGlassGeo, matGlass, false);
    hGlass.rotation.x = Math.PI * 0.5;
    hGlass.position.set(0, L.hygroY, L.zFront + 0.015 * S);
    animGroup.add(hGlass);
    hGlassGeo.dispose();
  }

  // ---- 8. Bottom Spirit Level Plaque ----
  const levelFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.levelW, L.levelH, 0.014 * S, 0.005 * S, 0.008 * S, 0.0025 * S, { upAxis: '+z' }));
  const levelFrame = markNamedPart(makeMesh('spirit_level_frame', levelFrameGeo, matBrass));
  levelFrame.position.set(0, L.levelY, L.zFront + 0.004 * S);
  animGroup.add(levelFrame);
  levelFrameGeo.dispose();

  const levelTubeGeo = makeLatheProfile([
    [0, 0], [0.006 * S, 0], [0.006 * S, L.levelW * 0.72], [0, L.levelW * 0.72]
  ], 10);
  const levelTube = makeMesh('spirit_level_tube', levelTubeGeo, matLevelFluid);
  levelTube.rotation.z = Math.PI * 0.5;
  levelTube.position.set(L.levelW * 0.36, L.levelY, L.zFront + 0.008 * S);
  animGroup.add(levelTube);
  levelTubeGeo.dispose();

  // ---- 9. Backplate Inspection Door & Wall-Hanging Hardware (back_34 Polish) ----
  const backDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW * 0.52, L.caseH * 0.32, 0.008 * S, 0.003 * S, 1, 2.5));
  const backDoor = markNamedPart(makeMesh('barometer_back_access_door', backDoorGeo, matWoodDark));
  backDoor.position.set(0, L.dialY, L.zBack - 0.002 * S);
  animGroup.add(backDoor);
  backDoorGeo.dispose();

  const latchGeo = makeRoundedBox(0.018 * S, 0.008 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  for (const [li, ly] of [[1, L.dialY + L.caseH * 0.14], [2, L.dialY - L.caseH * 0.14]]) {
    const latch = makeMesh(`back_door_turnbutton_${li}`, latchGeo, matBrass);
    latch.position.set(0, ly, L.zBack - 0.006 * S);
    animGroup.add(latch);
  }
  latchGeo.dispose();

  const hangerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.044 * S, 0.006 * S, 0.003 * S, 1, 2.4));
  const hangerPlate = markNamedPart(makeMesh('wall_hanger_plate', hangerPlateGeo, matBrass));
  hangerPlate.position.set(0, L.caseH * 0.92, L.zBack - 0.002 * S);
  animGroup.add(hangerPlate);
  hangerPlateGeo.dispose();

  const hangerLoopGeo = new THREE.TorusGeometry(0.016 * S, 0.004 * S, 8, 16);
  const hangerLoop = makeMesh('wall_hanger_loop', hangerLoopGeo, matBrass);
  hangerLoop.position.set(0, L.caseH * 0.955, L.zBack - 0.004 * S);
  animGroup.add(hangerLoop);
  hangerLoopGeo.dispose();

  // ---- 10. Sockets & Analytical Collider ----
  addSocket('wall_mount', animGroup, [0, L.caseH * 0.5, L.zBack], [0, Math.PI, 0], {
    provides: 'prop_small'
  });
  addSocket('dial_light_fx', animGroup, [0, L.dialY + L.rBezel + 0.002 * S, L.zFront + 0.024 * S], [0, 0, 0], {
    accepts: ['vfx_status']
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