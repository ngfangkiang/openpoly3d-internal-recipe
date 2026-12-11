// Asset: magic_carpet | Pack: arabian_bazaar | OpenPoly3D V1.0 Recipe
// Sweeping enchanted woven carpet with articulated corner tassels, silk bolster, brass lantern & arcane levitation ring.

export const meta = {
  id: 'magic_carpet',
  name: 'Arabian Magic Carpet',
  pack: 'arabian_bazaar',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rideable_mount', 'hover_levitation', 'customizable_colorway', 'night_emissive'],
  sceneTags: ['arabian', 'bazaar', 'magic', 'carpet', 'rug', 'flying', 'fantasy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    rider_seat: 'Center silk seat pad for a seated rider character',
    front_entry: 'Front prow approach point for mounting or wind-trail VFX',
    thruster_fx: 'Underside arcane medallion core for levitation trail VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_crimson',
      options: ['royal_crimson', 'sapphire_night', 'emerald_oasis']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    carpetLength: {
      type: 'number',
      group: 'proportion',
      default: 2.20,
      min: 1.70,
      max: 2.80,
      step: 0.10
    },
    hasCushionAndLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hoverCurl: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      label: 'Royal Crimson Carpet',
      values: {
        colorway: 'royal_crimson',
        accentColor: '',
        carpetLength: 2.20,
        hasCushionAndLantern: true,
        hoverCurl: 0.35,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Travel Rug',
      values: {
        colorway: 'emerald_oasis',
        accentColor: '',
        carpetLength: 1.70,
        hasCushionAndLantern: false,
        hoverCurl: 0.10,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Sultan Carpet',
      values: {
        colorway: 'royal_crimson',
        accentColor: '',
        carpetLength: 2.80,
        hasCushionAndLantern: true,
        hoverCurl: 0.65,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Starlit Arcane Flight',
      values: {
        colorway: 'sapphire_night',
        accentColor: '#00E5FF',
        carpetLength: 2.30,
        hasCushionAndLantern: true,
        hoverCurl: 0.55,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Racing Wind Runner',
      values: {
        colorway: 'emerald_oasis',
        accentColor: '#FF9E2C',
        carpetLength: 2.50,
        hasCushionAndLantern: false,
        hoverCurl: 0.85,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'arabian_genie_lamp',
    'bazaar_spice_stall',
    'desert_lantern_post',
    'gilded_silk_cushion'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeShockwaveRingGeo,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    drawCivilizationMotif, makeVfxAlphaGradient,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_crimson', 'sapphire_night', 'emerald_oasis'], 'royal_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const carpetLength = clamp(options.carpetLength, 1.70, 2.80, 2.20);
  const hasCushionAndLantern = options.hasCushionAndLantern !== undefined ? Boolean(options.hasCushionAndLantern) : true;
  const hoverCurl = clamp(options.hoverCurl, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, carpetLength, hasCushionAndLantern, hoverCurl, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    royal_crimson: {
      carpet: '#9C263B',
      border: '#5A192A',
      cushion: '#C93B4B',
      tassel: '#E3A93C',
      gold: '#D8A748',
      brass: '#8A6329',
      scroll: '#E9D7B5',
      glow: '#FF9E2C'
    },
    sapphire_night: {
      carpet: '#244688',
      border: '#182C5A',
      cushion: '#3863B2',
      tassel: '#E8B854',
      gold: '#DFB354',
      brass: '#6F5830',
      scroll: '#E6DCC8',
      glow: '#00E5FF'
    },
    emerald_oasis: {
      carpet: '#236B50',
      border: '#174736',
      cushion: '#358C68',
      tassel: '#E4AE42',
      gold: '#D6A445',
      brass: '#7A5928',
      scroll: '#EDE0C2',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    carpetL: carpetLength * S,
    carpetW: clamp(carpetLength * 0.62, 1.08, 1.62, 1.36) * S,
    carpetThick: 0.056 * S,
    hoverY: 0.30 * S,
    hoverCurl,
    rPiping: 0.022 * S,
    hemDepth: 0.068 * S,
    tasselDrop: 0.24 * S,
    cushionW: 0.68 * S,
    cushionH: 0.11 * S,
    cushionD: 0.62 * S,
    rBolster: 0.105 * S,
    bolsterW: 0.72 * S,
    rRingInner: 0.42 * S,
    rRingOuter: 0.68 * S
  });

  const evalWaveY = (u) => {
    const frontLift = u > 0.55 ? Math.pow((u - 0.55) / 0.45, 2.0) * (0.20 * L.hoverCurl + 0.035) * S : 0;
    const rearLift = u < 0.35 ? Math.pow((0.35 - u) / 0.35, 2.0) * (0.10 * L.hoverCurl + 0.025) * S : 0;
    const midWave = Math.sin(u * Math.PI * 2.0 - 0.55) * 0.026 * (0.35 + L.hoverCurl) * S;
    return frontLift + rearLift + midWave;
  };
  const evalWaveZ = (u) => (u - 0.5) * L.carpetL;
  const evalWaveSlope = (u) => {
    const du = 0.01;
    const u0 = Math.max(0, u - du);
    const u1 = Math.min(1, u + du);
    return Math.atan2(evalWaveY(u1) - evalWaveY(u0), evalWaveZ(u1) - evalWaveZ(u0));
  };

  const matCarpet = makeMat('mat_carpet_weave', 'primary_surface', {
    color: pal.carpet,
    roughness: 0.82,
    metalness: 0.02,
    microKind: 'cloth_fold',
    weathering: roleProfile.weatheringPreset
  });
  const matBorder = makeMat('mat_carpet_border', 'secondary_trim', {
    color: pal.border,
    roughness: 0.78,
    metalness: 0.03,
    microKind: 'cloth_fold'
  });
  const matCushion = makeMat('mat_carpet_cushion', 'cloth_accent', {
    color: pal.cushion,
    roughness: 0.72,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matTassel = makeMat('mat_carpet_tassel', 'cloth_accent', {
    color: pal.tassel,
    roughness: 0.66,
    metalness: 0.06,
    microKind: 'cloth'
  });
  const matGold = makeMat('mat_carpet_gold', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_carpet_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matScroll = makeMat('mat_carpet_scroll', 'secondary_trim', {
    color: pal.scroll,
    roughness: 0.76,
    metalness: 0.02,
    microKind: 'leather'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#AEE4FF',
    roughness: 0.12,
    metalness: 0.10,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matGlow = makeMat('mat_carpet_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const runeTex = makeVfxAlphaGradient('rune_ring', {
    size: 256,
    steps: 4,
    colorRamp: ['#FFF6E5', glowHex, '#D8A748', '#4A2B18']
  });
  const matVfxRing = makeMat('mat_carpet_vfx_ring', 'emissive_core', {
    color: glowHex,
    map: runeTex,
    alphaTest: 0.35,
    side: THREE.DoubleSide,
    roughness: 0.20,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.30 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });
  registerMaterialEffect(matVfxRing, {
    scrollUV: [0.16, 0],
    pulseHz: 0.85,
    pulseAmpRange: [0.7, 1.3]
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_carpet_weave) matByName.mat_carpet_weave.color.set(p.carpet);
    if (matByName.mat_carpet_border) matByName.mat_carpet_border.color.set(p.border);
    if (matByName.mat_carpet_cushion) matByName.mat_carpet_cushion.color.set(p.cushion);
    if (matByName.mat_carpet_tassel) matByName.mat_carpet_tassel.color.set(p.tassel);
    if (matByName.mat_carpet_gold) matByName.mat_carpet_gold.color.set(p.gold);
    if (matByName.mat_carpet_brass) matByName.mat_carpet_brass.color.set(p.brass);
    if (matByName.mat_carpet_glow) {
      matByName.mat_carpet_glow.color.set(gHex);
      setDayEmissive(matByName.mat_carpet_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_carpet_glow, gHex, 1.45);
    }
    if (matByName.mat_carpet_vfx_ring) {
      matByName.mat_carpet_vfx_ring.color.set(gHex);
      setDayEmissive(matByName.mat_carpet_vfx_ring, gHex, 0.28);
      setNightEmissive(matByName.mat_carpet_vfx_ring, gHex, 1.30);
    }
  });

  const carpetPivot = markNamedPart(mountPivotAtLocal('carpet_pivot', animGroup, [0, L.hoverY, 0], {
    role: 'hover_body',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-20, 20], y: [-180, 180], z: [-25, 25] },
    idleMotion: { bobAmpMeters: 0.045 * S, bobHz: 0.75 }
  }));
  const carpetOffset = makeOffsetGroup(carpetPivot, 'carpet_pose_offset', { rot: [-L.hoverCurl * 0.06, 0, 0] });

  const halfW = L.carpetW * 0.5;
  const halfT = L.carpetThick * 0.5;
  const edgeRollT = halfT * 1.16;
  const deckProfile = [
    [-halfW, 0],
    [-halfW * 0.96, edgeRollT],
    [-halfW * 0.84, halfT * 1.02],
    [-halfW * 0.45, halfT],
    [0, halfT * 1.05],
    [halfW * 0.45, halfT],
    [halfW * 0.84, halfT * 1.02],
    [halfW * 0.96, edgeRollT],
    [halfW, 0],
    [halfW * 0.96, -edgeRollT],
    [halfW * 0.84, -halfT * 1.02],
    [halfW * 0.45, -halfT],
    [0, -halfT * 1.05],
    [-halfW * 0.45, -halfT],
    [-halfW * 0.84, -halfT * 1.02],
    [-halfW * 0.96, -edgeRollT]
  ];

  const spinePts = [];
  const spineStations = [];
  const spineSamples = 11;
  for (let i = 0; i < spineSamples; i++) {
    const u = i / (spineSamples - 1);
    spinePts.push([0, evalWaveY(u), evalWaveZ(u)]);
    const endPinch = 1.0 - 0.03 * Math.pow(Math.abs(u - 0.5) * 2.0, 2.0);
    spineStations.push({ t: u, profile: deckProfile, scaleX: endPinch, scaleY: 1.0 });
  }
  const carpetGeo = makeLoftSurface(spinePts, spineStations, {
    tubularSeg: 22,
    radialSeg: 16,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothCapNormals: true
  });
  const carpetMesh = markNamedPart(makeMesh('carpet_woven_deck', carpetGeo, matCarpet));
  carpetOffset.add(carpetMesh);
  carpetGeo.dispose();

  const matTapestryDecal = makeCanvasDecal('mat_carpet_tapestry_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.border;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.fillStyle = pal.carpet;
    ctx2d.fillRect(48, 48, w - 96, h - 96);

    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(56, 56, w - 112, h - 112);

    ctx2d.save();
    ctx2d.translate(w * 0.5, h * 0.5);
    ctx2d.fillStyle = pal.border;
    for (const ang of [0, Math.PI * 0.25]) {
      ctx2d.save();
      ctx2d.rotate(ang);
      ctx2d.fillRect(-108, -108, 216, 216);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(-108, -108, 216, 216);
      ctx2d.restore();
    }
    ctx2d.restore();

    drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
      bgColor: pal.border,
      primaryColor: '#F2C96B',
      accentColor: pal.glow,
      transparentBg: true
    });

    ctx2d.fillStyle = '#E6B84C';
    for (const [cx, cy] of [[84, 84], [w - 84, 84], [84, h - 84], [w - 84, h - 84]]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 20, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = pal.border;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 9, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#E6B84C';
    }
  }, { width: 512, height: 512, roughness: 0.74, metalness: 0.14 });

  mountSurfaceDecal('carpet_top_tapestry', carpetMesh, matTapestryDecal, [L.carpetW * 0.84, L.carpetL * 0.82], {
    face: '+y',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    conformSegX: 8,
    conformSegY: 14,
    parent: carpetOffset
  });

  for (const sgn of [-1, 1]) {
    const sidePts = [];
    for (let i = 0; i < spineSamples; i++) {
      const u = i / (spineSamples - 1);
      const endPinch = 1.0 - 0.03 * Math.pow(Math.abs(u - 0.5) * 2.0, 2.0);
      sidePts.push([sgn * (halfW * endPinch - 0.008 * S), evalWaveY(u), evalWaveZ(u)]);
    }
    const pipeGeo = makeTaperedTube(sidePts, L.rPiping, 20, 8, { profile: 'round', capEnds: true });
    const pipeMesh = makeMesh(`carpet_edge_piping_${sgn > 0 ? 'l' : 'r'}`, pipeGeo, matGold);
    carpetOffset.add(pipeMesh);
    pipeGeo.dispose();
  }

  const hemGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.carpetW * 0.96, L.carpetThick * 1.18, L.hemDepth, 0.014 * S, 2, 2.4));
  const fringeGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0.006 * S],
    [0.018 * S, 0.045 * S],
    [0.011 * S, 0.088 * S],
    [0, 0.095 * S]
  ], 8);

  for (const [endTag, uEnd, zDir] of [['front', 1.0, 1], ['rear', 0.0, -1]]) {
    const yEnd = evalWaveY(uEnd);
    const zEnd = evalWaveZ(uEnd);
    const slope = evalWaveSlope(uEnd);

    const hemBar = markNamedPart(makeMesh(`carpet_hem_${endTag}`, hemGeo, matBorder));
    hemBar.position.set(0, yEnd, zEnd - zDir * 0.014 * S);
    hemBar.rotation.x = -slope;
    carpetOffset.add(hemBar);

    const trimStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.carpetW * 0.94, L.carpetThick * 1.24, 0.022 * S, 0.006 * S, 1, 2.6));
    const trimStrip = makeMesh(`carpet_hem_gold_${endTag}`, trimStripGeo, matGold);
    trimStrip.position.set(0, yEnd, zEnd - zDir * 0.042 * S);
    trimStrip.rotation.x = -slope;
    carpetOffset.add(trimStrip);
    trimStripGeo.dispose();

    const fringeCount = 7;
    for (let f = 0; f < fringeCount; f++) {
      const fx = (-0.42 + (f / (fringeCount - 1)) * 0.84) * L.carpetW;
      const tuft = makeMesh(`carpet_fringe_${endTag}_${f + 1}`, fringeGeo, matTassel);
      tuft.position.set(fx, yEnd - 0.004 * S, zEnd + zDir * 0.004 * S);
      tuft.rotation.x = zDir > 0 ? Math.PI * 0.5 - slope + 0.25 : -Math.PI * 0.5 - slope - 0.25;
      carpetOffset.add(tuft);
    }
  }
  hemGeo.dispose();
  fringeGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.062 * S, -0.062 * S],
      [0.062 * S, -0.062 * S],
      [0.062 * S, 0.024 * S],
      [0.024 * S, 0.062 * S],
      [-0.062 * S, 0.062 * S]
    ],
    L.carpetThick * 1.32,
    0.008 * S,
    { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0.004 * S],
    [0.026 * S, 0.022 * S],
    [0.018 * S, 0.042 * S],
    [0, 0.046 * S]
  ], 10);
  const bellGeo = makeLatheProfile([
    [0, 0],
    [0.044 * S, 0.012 * S],
    [0.048 * S, 0.055 * S],
    [0.032 * S, 0.105 * S],
    [0.018 * S, 0.132 * S],
    [0, 0.138 * S]
  ], 12);
  const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));

  const cornerDefs = [
    ['fl', 1, 1.0, 1],
    ['fr', -1, 1.0, 1],
    ['bl', 1, 0.0, -1],
    ['br', -1, 0.0, -1]
  ];
  for (const [cTag, sx, uEnd, sz] of cornerDefs) {
    const cx = sx * (halfW * 0.96 - 0.024 * S);
    const cy = evalWaveY(uEnd);
    const cz = evalWaveZ(uEnd) - sz * 0.024 * S;
    const slope = evalWaveSlope(uEnd);

    const clasp = makeMesh(`carpet_clasp_${cTag}`, claspGeo, matGold);
    clasp.position.set(cx, cy, cz);
    clasp.rotation.set(-slope, sx * sz > 0 ? Math.PI * 0.5 : 0, 0);
    carpetOffset.add(clasp);

    const tPivot = markNamedPart(mountPivotAtLocal(`tassel_${cTag}_pivot`, carpetOffset, [
      sx * (halfW * 0.97),
      cy - 0.012 * S,
      evalWaveZ(uEnd) + sz * 0.012 * S
    ], {
      role: 'tassel_swing',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-35, 35], z: [-25, 25] }
    }));

    const trailSweep = -0.055 * (0.4 + L.hoverCurl) * S;
    const cordGeo = makeTaperedTube([
      [0, 0.016 * S, 0],
      [sx * 0.012 * S, -L.tasselDrop * 0.30, trailSweep * 0.45],
      [sx * 0.018 * S, -L.tasselDrop * 0.56, trailSweep]
    ], [0.012 * S, 0.010 * S, 0.011 * S], 8, 8, { profile: 'round', capEnds: true });
    const cordMesh = makeMesh(`tassel_cord_${cTag}`, cordGeo, matGold);
    tPivot.add(cordMesh);
    cordGeo.dispose();

    const bellTopY = -L.tasselDrop * 0.52;
    const ferrule = makeMesh(`tassel_ferrule_${cTag}`, ferruleGeo, matGold);
    ferrule.position.set(sx * 0.018 * S, bellTopY - 0.024 * S, trailSweep);
    tPivot.add(ferrule);

    const bell = makeMesh(`tassel_bell_${cTag}`, bellGeo, matTassel);
    bell.position.set(sx * 0.018 * S, bellTopY - 0.145 * S, trailSweep);
    tPivot.add(bell);

    const bead = makeMesh(`tassel_gem_${cTag}`, beadGeo, matGlow, false);
    bead.position.set(sx * 0.018 * S, bellTopY + 0.008 * S, trailSweep + 0.014 * S);
    tPivot.add(bead);
  }
  claspGeo.dispose();
  ferruleGeo.dispose();
  bellGeo.dispose();
  beadGeo.dispose();

  const seatU = 0.46;
  const seatY = evalWaveY(seatU) + halfT;
  const seatZ = evalWaveZ(seatU);

  if (hasCushionAndLantern) {
    const cushionMesh = markNamedPart(makeMesh(
      'rider_silk_cushion',
      makeRoundedBox(L.cushionW, L.cushionH, L.cushionD, 0.042 * S, 2, 2.2, 0.94),
      matCushion
    ));
    cushionMesh.position.set(0, seatY + L.cushionH * 0.42, seatZ);
    carpetOffset.add(cushionMesh);

    const cushionPipingPts = [];
    const pipeSegs = 16;
    for (let i = 0; i < pipeSegs; i++) {
      const a = (i / pipeSegs) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const px = Math.sign(ca) * Math.pow(Math.abs(ca), 0.72) * (L.cushionW * 0.48);
      const pz = Math.sign(sa) * Math.pow(Math.abs(sa), 0.72) * (L.cushionD * 0.48);
      cushionPipingPts.push([px, seatY + L.cushionH * 0.44, seatZ + pz]);
    }
    const cushionPipeGeo = makeTaperedTube(cushionPipingPts, 0.012 * S, 20, 8, { closed: true, profile: 'round' });
    carpetOffset.add(makeMesh('rider_cushion_piping', cushionPipeGeo, matGold));
    cushionPipeGeo.dispose();

    const tuftGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    for (const [ti, tx, tz] of [
      [1, 0, 0],
      [2, -0.22 * S, -0.18 * S],
      [3, 0.22 * S, -0.18 * S],
      [4, -0.22 * S, 0.18 * S],
      [5, 0.22 * S, 0.18 * S]
    ]) {
      const tuft = makeMesh(`cushion_button_${ti}`, tuftGeo, matGold);
      tuft.position.set(tx, seatY + L.cushionH * 0.88, seatZ + tz);
      carpetOffset.add(tuft);
    }
    tuftGeo.dispose();

    const bolsterU = 0.28;
    const bolsterY = evalWaveY(bolsterU) + halfT + L.rBolster * 0.78;
    const bolsterZ = evalWaveZ(bolsterU);
    const bolsterGeo = makeLatheProfile([
      [0, -L.bolsterW * 0.5],
      [L.rBolster * 0.68, -L.bolsterW * 0.47],
      [L.rBolster * 0.96, -L.bolsterW * 0.36],
      [L.rBolster, 0],
      [L.rBolster * 0.96, L.bolsterW * 0.36],
      [L.rBolster * 0.68, L.bolsterW * 0.47],
      [0, L.bolsterW * 0.5]
    ], 14);
    const bolsterMesh = markNamedPart(makeMesh('rider_rear_bolster', bolsterGeo, matBorder));
    bolsterMesh.rotation.z = Math.PI * 0.5;
    bolsterMesh.position.set(0, bolsterY, bolsterZ);
    carpetOffset.add(bolsterMesh);
    bolsterGeo.dispose();

    const bolsterCapGeo = makeLatheProfile([
      [0, 0],
      [L.rBolster * 0.56, 0.008 * S],
      [L.rBolster * 0.42, 0.026 * S],
      [0.018 * S, 0.044 * S],
      [0, 0.048 * S]
    ], 10);
    const bolsterBandGeo = new THREE.TorusGeometry(L.rBolster * 0.98, 0.012 * S, 8, 16);
    for (const sgn of [-1, 1]) {
      const cap = makeMesh(`bolster_cap_${sgn > 0 ? 'l' : 'r'}`, bolsterCapGeo, matGold);
      cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      cap.position.set(sgn * (L.bolsterW * 0.48), bolsterY, bolsterZ);
      carpetOffset.add(cap);

      const band = makeMesh(`bolster_band_${sgn > 0 ? 'l' : 'r'}`, bolsterBandGeo, matGold);
      band.rotation.y = Math.PI * 0.5;
      band.position.set(sgn * (L.bolsterW * 0.30), bolsterY, bolsterZ);
      carpetOffset.add(band);
    }
    bolsterCapGeo.dispose();
    bolsterBandGeo.dispose();

    const lanternU = 0.72;
    const lanternBaseX = halfW * 0.72;
    const lanternBaseY = evalWaveY(lanternU) + halfT;
    const lanternBaseZ = evalWaveZ(lanternU);

    const hookPts = [
      [lanternBaseX, lanternBaseY - 0.018 * S, lanternBaseZ],
      [lanternBaseX + 0.03 * S, lanternBaseY + 0.16 * S, lanternBaseZ + 0.02 * S],
      [lanternBaseX + 0.01 * S, lanternBaseY + 0.32 * S, lanternBaseZ + 0.06 * S],
      [lanternBaseX - 0.07 * S, lanternBaseY + 0.34 * S, lanternBaseZ + 0.08 * S],
      [lanternBaseX - 0.08 * S, lanternBaseY + 0.28 * S, lanternBaseZ + 0.08 * S]
    ];
    const hookGeo = makeTaperedTube(hookPts, [0.020 * S, 0.016 * S, 0.013 * S, 0.011 * S, 0.010 * S], 14, 8, {
      profile: 'round',
      capEnds: true
    });
    carpetOffset.add(markNamedPart(makeMesh('bazaar_lantern_arm', hookGeo, matBrass)));
    hookGeo.dispose();

    const armCollarGeo = makeLatheProfile([
      [0, 0],
      [0.046 * S, 0.006 * S],
      [0.038 * S, 0.028 * S],
      [0.022 * S, 0.044 * S],
      [0, 0.048 * S]
    ], 10);
    const armCollar = makeMesh('bazaar_lantern_socket_base', armCollarGeo, matGold);
    armCollar.position.set(lanternBaseX, lanternBaseY - 0.012 * S, lanternBaseZ);
    carpetOffset.add(armCollar);
    armCollarGeo.dispose();

    const lanX = lanternBaseX - 0.08 * S;
    const lanTopY = lanternBaseY + 0.28 * S;
    const lanZ = lanternBaseZ + 0.08 * S;

    const lanCapGeo = makeLatheProfile([
      [0, 0],
      [0.068 * S, 0.008 * S],
      [0.056 * S, 0.034 * S],
      [0.026 * S, 0.064 * S],
      [0.012 * S, 0.088 * S],
      [0, 0.095 * S]
    ], 8);
    const lanCap = markNamedPart(makeMesh('bazaar_lantern_dome', lanCapGeo, matGold));
    lanCap.position.set(lanX, lanTopY - 0.078 * S, lanZ);
    carpetOffset.add(lanCap);
    lanCapGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, 0],
      [0.052 * S, 0.008 * S],
      [0.062 * S, 0.055 * S],
      [0.056 * S, 0.110 * S],
      [0, 0.118 * S]
    ], 8);
    const lanGlass = makeMesh('bazaar_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanX, lanTopY - 0.192 * S, lanZ);
    carpetOffset.add(lanGlass);
    lanGlassGeo.dispose();

    const lanCore = makeMesh('bazaar_lantern_flame', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0))), matGlow, false);
    lanCore.position.set(lanX, lanTopY - 0.132 * S, lanZ);
    carpetOffset.add(lanCore);

    const lanFootGeo = makeLatheProfile([
      [0, 0],
      [0.014 * S, 0.012 * S],
      [0.058 * S, 0.038 * S],
      [0.064 * S, 0.052 * S],
      [0, 0.056 * S]
    ], 8);
    const lanFoot = makeMesh('bazaar_lantern_foot', lanFootGeo, matBrass);
    lanFoot.position.set(lanX, lanTopY - 0.236 * S, lanZ);
    carpetOffset.add(lanFoot);
    lanFootGeo.dispose();

    const scrollU = 0.34;
    const scrollX = -halfW * 0.62;
    const scrollY = evalWaveY(scrollU) + halfT + 0.036 * S;
    const scrollZ = evalWaveZ(scrollU);
    const scrollLen = 0.36 * S;
    const rScroll = 0.042 * S;
    const scrollGeo = makeLatheProfile([
      [0, -scrollLen * 0.5],
      [rScroll * 0.85, -scrollLen * 0.48],
      [rScroll, -scrollLen * 0.40],
      [rScroll, scrollLen * 0.40],
      [rScroll * 0.85, scrollLen * 0.48],
      [0, scrollLen * 0.5]
    ], 12);
    const scrollMesh = markNamedPart(makeMesh('bazaar_star_scroll', scrollGeo, matScroll));
    scrollMesh.rotation.set(Math.PI * 0.5, 0.22, 0.14);
    scrollMesh.position.set(scrollX, scrollY, scrollZ);
    carpetOffset.add(scrollMesh);
    scrollGeo.dispose();

    const scrollBand = makeMesh('bazaar_scroll_ribbon', new THREE.TorusGeometry(rScroll * 1.04, 0.009 * S, 8, 14), matCushion);
    scrollBand.position.set(scrollX, scrollY, scrollZ);
    scrollBand.rotation.set(0.14, 0.22, 0);
    carpetOffset.add(scrollBand);
  }

  const coreU = 0.50;
  const coreY = evalWaveY(coreU) - halfT - 0.008 * S;
  const coreZ = evalWaveZ(coreU);
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', carpetOffset, [0, coreY, coreZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y' }
  }));

  const starPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const r = i % 2 === 0 ? 0.19 * S : 0.11 * S;
    starPts.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  const medallionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.028 * S, 0.006 * S, {
    axis: 'y',
    cornerRadius: 0.005 * S,
    bevelSegments: 1
  }));
  const medallionMesh = makeMesh('arcane_under_medallion', medallionGeo, matGold);
  medallionMesh.position.set(0, 0.006 * S, 0);
  corePivot.add(medallionMesh);
  medallionGeo.dispose();

  const coreCrystal = makeMesh('arcane_under_crystal', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.062 * S, 0))), matGlow, false);
  coreCrystal.scale.set(1.0, 0.55, 1.0);
  coreCrystal.position.set(0, -0.016 * S, 0);
  corePivot.add(coreCrystal);

  const ringGeo = makeShockwaveRingGeo(L.rRingInner, L.rRingOuter, 0.018 * S, {
    radialSeg: 28,
    ringSeg: 2,
    waveCount: 8,
    waveAmp: 0.012 * S
  });
  const vfxRing = makeMesh('arcane_levitation_ring', ringGeo, matVfxRing, false);
  vfxRing.position.set(0, -0.14 * S, 0);
  vfxRing.receiveShadow = false;
  vfxRing.userData.allowFloat = true;
  corePivot.add(vfxRing);
  ringGeo.dispose();

  const seatTopY = hasCushionAndLantern ? seatY + L.cushionH * 0.92 : seatY + 0.012 * S;
  addSocket('rider_seat', carpetOffset, [0, seatTopY, seatZ], [0, 0, 0], {
    accepts: ['character_rider']
  });
  addSocket('front_entry', animGroup, [0, L.hoverY + evalWaveY(1.0), evalWaveZ(1.0) + 0.18 * S], [0, 0, 0], {
    accepts: ['character_rider', 'vfx_trail']
  });
  addSocket('thruster_fx', corePivot, [0, -0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_thruster', 'vfx_trail']
  });

  addAutoCollider(carpetMesh, {
    name: 'col_carpet_deck',
    type: 'box',
    parentNode: carpetOffset,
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