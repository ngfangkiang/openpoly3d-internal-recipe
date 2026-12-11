// Asset: bobber_float_red | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Classic two-tone red-and-cream vinyl-chibi fishing bobber float with spring clip, sighting antenna & swivel rig.

export const meta = {
  id: 'bobber_float_red',
  name: 'Classic Red Fishing Bobber Float',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'buoyant_float', 'fishing_tackle', 'customizable_colorway'],
  sceneTags: ['fishing', 'bobber', 'float', 'red', 'cozy', 'tackle', 'water', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    line_attach_top: 'Top spring-clip wire eye for attaching main fishing line or bite VFX',
    line_attach_bottom: 'Bottom keel anchor for attaching leader line, hook, or bait rig',
    top_stack: 'Tip of bobber crown or glow antenna for bite-alert status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_crimson',
      options: ['classic_crimson', 'cherry_cork', 'harbor_scarlet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyElongation: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.35,
      step: 0.05
    },
    hasGlowAntenna: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSwivelRig: {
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
      min: 0.70,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Red Float',
      values: {
        colorway: 'classic_crimson',
        accentColor: '',
        bodyElongation: 1.0,
        hasGlowAntenna: true,
        hasSwivelRig: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Pond Ball',
      values: {
        colorway: 'cherry_cork',
        accentColor: '',
        bodyElongation: 0.85,
        hasGlowAntenna: false,
        hasSwivelRig: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Harbor Quill',
      values: {
        colorway: 'harbor_scarlet',
        accentColor: '',
        bodyElongation: 1.30,
        hasGlowAntenna: true,
        hasSwivelRig: true,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Night-Bite Glow Float',
      values: {
        colorway: 'classic_crimson',
        accentColor: '#00E5FF',
        bodyElongation: 1.10,
        hasGlowAntenna: true,
        hasSwivelRig: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Teardrop Cork Float',
      values: {
        colorway: 'cherry_cork',
        accentColor: '#FF9E2C',
        bodyElongation: 1.25,
        hasGlowAntenna: true,
        hasSwivelRig: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'wooden_fishing_rod',
    'cozy_tackle_box',
    'woven_fishing_creel',
    'brass_fishing_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    wrapRibbonOnSurface, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_crimson', 'cherry_cork', 'harbor_scarlet'], 'classic_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyElongation = clamp(options.bodyElongation, 0.80, 1.35, 1.0);
  const hasGlowAntenna = options.hasGlowAntenna !== undefined ? Boolean(options.hasGlowAntenna) : true;
  const hasSwivelRig = options.hasSwivelRig !== undefined ? Boolean(options.hasSwivelRig) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyElongation, hasGlowAntenna, hasSwivelRig, nightMode, scale: scaleVal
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
    classic_crimson: {
      red: '#D6323E',
      lower: '#F5EFE2',
      cork: '#A87C50',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      line: '#3B4A3E',
      glow: '#FF9E2C'
    },
    cherry_cork: {
      red: '#B82436',
      lower: '#C89662',
      cork: '#875B38',
      brass: '#C28E46',
      steel: '#9AA6B4',
      line: '#4A3A2B',
      glow: '#00E5FF'
    },
    harbor_scarlet: {
      red: '#E8422C',
      lower: '#F0F5FA',
      cork: '#2E4C78',
      brass: '#DFB256',
      steel: '#C4D0DC',
      line: '#2A3340',
      glow: '#7CFF4F'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBodyX = 0.135 * S;
  const rBodyY = 0.135 * bodyElongation * S;
  const rCollar = rBodyX + 0.009 * S;
  const collarHalfH = 0.017 * S;
  const rBushing = 0.036 * S;
  const bushingH = 0.026 * S;
  const plungerH = 0.036 * S;
  const rPlunger = 0.022 * S;
  const mastH = hasGlowAntenna ? 0.135 * S : 0;
  const rMastBase = 0.014 * S;
  const rMastTip = 0.009 * S;
  const rGlowBead = 0.020 * S;
  const keelH = 0.095 * S;
  const rKeelTop = 0.034 * S;
  const rFoot = 0.044 * S;
  const keelBotY = -(rBodyY + keelH);
  const centerY = rBodyY + keelH;
  const topPlungerY = rBodyY + bushingH - 0.008 * S;
  const topTipY = topPlungerY + plungerH + (hasGlowAntenna ? mastH + rGlowBead * 1.45 : 0.008 * S);

  const L = strictLayout({
    S, rBodyX, rBodyY, rCollar, collarHalfH, rBushing, bushingH,
    plungerH, rPlunger, mastH, rMastBase, rMastTip, rGlowBead,
    keelH, rKeelTop, rFoot, keelBotY, centerY, topPlungerY, topTipY
  });

  const matRed = makeMat('mat_bobber_red', 'primary_surface', {
    color: pal.red,
    roughness: 0.24,
    metalness: 0.05,
    clearcoat: 0.52,
    clearcoatRoughness: 0.16,
    aoMode: 'warm',
    weathering: roleProfile.weatheringPreset
  });
  const matLower = makeMat('mat_bobber_lower', 'secondary_trim', {
    color: pal.lower,
    roughness: colorway === 'cherry_cork' ? 0.72 : 0.34,
    metalness: 0.03,
    aoMode: 'warm',
    microTexture: colorway === 'cherry_cork',
    microKind: 'cork'
  });
  const matCork = makeMat('mat_bobber_cork', 'wood_natural', {
    color: pal.cork,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork'
  });
  const matBrass = makeMat('mat_bobber_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_bobber_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matLine = makeMat('mat_bobber_line', 'cloth_accent', {
    color: pal.line,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth'
  });
  const matGlow = makeMat('mat_bobber_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_bobber_glass', 'glass_clear', {
    color: '#D8F3FF',
    roughness: 0.10,
    metalness: 0.08,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bobber_red) matByName.mat_bobber_red.color.set(p.red);
    if (matByName.mat_bobber_lower) matByName.mat_bobber_lower.color.set(p.lower);
    if (matByName.mat_bobber_cork) matByName.mat_bobber_cork.color.set(p.cork);
    if (matByName.mat_bobber_brass) matByName.mat_bobber_brass.color.set(p.brass);
    if (matByName.mat_bobber_steel) matByName.mat_bobber_steel.color.set(p.steel);
    if (matByName.mat_bobber_line) matByName.mat_bobber_line.color.set(p.line);
    if (matByName.mat_bobber_glow) {
      matByName.mat_bobber_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bobber_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_bobber_glow, gHex, 1.45);
    }
  });

  const bobberPivot = markNamedPart(mountPivotAtLocal('bobber_pivot', animGroup, [0, L.centerY, 0], {
    role: 'float_buoyancy',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-26, 26], y: [-180, 180], z: [-26, 26] },
    idleMotion: { bobAmpMeters: 0.018 * S, bobHz: 0.85, swayAmpDeg: 4, swayHz: 0.65 }
  }));

  const radialSeg = lodSeg(24, 14);
  const hemiSteps = 10;

  // Lower cream/cork hemisphere (watertight lathe)
  const lowerPts = [[0, -L.rBodyY]];
  for (let i = 1; i <= hemiSteps; i++) {
    const t = i / hemiSteps;
    const ang = -Math.PI * 0.5 + t * Math.PI * 0.5;
    const taper = 1.0 - (bodyElongation - 1.0) * 0.14 * (1 - t);
    const rx = Math.max(0.002, Math.cos(ang) * L.rBodyX * taper);
    const ry = Math.sin(ang) * L.rBodyY;
    lowerPts.push([rx, ry]);
  }
  lowerPts.push([0, 0.002 * S]);
  const lowerGeo = makeLatheProfile(lowerPts, radialSeg);
  const lowerMesh = markNamedPart(makeMesh('bobber_lower_shell', lowerGeo, matLower));
  bobberPivot.add(lowerMesh);
  lowerGeo.dispose();

  // Upper crimson dome (watertight lathe)
  const upperPts = [[0, -0.002 * S]];
  for (let i = 0; i <= hemiSteps; i++) {
    const t = i / hemiSteps;
    const ang = t * Math.PI * 0.5;
    const shoulder = 1.0 + 0.03 * Math.sin(t * Math.PI);
    const rx = Math.max(0.002, Math.cos(ang) * L.rBodyX * shoulder);
    const ry = Math.sin(ang) * L.rBodyY;
    upperPts.push([rx, ry]);
  }
  upperPts.push([0, L.rBodyY]);
  const upperGeo = makeLatheProfile(upperPts, radialSeg);
  const upperMesh = markNamedPart(makeMesh('bobber_upper_dome', upperGeo, matRed));
  bobberPivot.add(upperMesh);
  upperGeo.dispose();

  // Chunky equatorial cork collar with beveled shoulders
  const collarPts = [
    [0, -L.collarHalfH],
    [L.rBodyX - 0.004 * S, -L.collarHalfH],
    [L.rCollar, -L.collarHalfH * 0.62],
    [L.rCollar + 0.002 * S, 0],
    [L.rCollar, L.collarHalfH * 0.62],
    [L.rBodyX - 0.004 * S, L.collarHalfH],
    [0, L.collarHalfH]
  ];
  const collarGeo = makeLatheProfile(collarPts, radialSeg);
  const collarMesh = markNamedPart(makeMesh('bobber_equator_collar', collarGeo, matCork));
  bobberPivot.add(collarMesh);
  collarGeo.dispose();

  // Twin brass bezel rings framing the equatorial collar
  const bezelGeo = new THREE.TorusGeometry(L.rCollar - 0.002 * S, 0.0055 * S, 8, radialSeg);
  for (const [tag, sy] of [['top', 1], ['bot', -1]]) {
    const ring = makeMesh(`bobber_accent_ring_${tag}`, bezelGeo, sy > 0 ? matBrass : matBrass);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(0, sy * (L.collarHalfH + 0.0025 * S), 0);
    bobberPivot.add(ring);
  }
  bezelGeo.dispose();

  // Four 1.5x domed brass rivets around equator for 4-view specular catches
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const rv = makeMesh(`bobber_equator_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(Math.cos(ang) * (L.rCollar + 0.002 * S), 0, Math.sin(ang) * (L.rCollar + 0.002 * S));
    bobberPivot.add(rv);
  }
  rivetGeo.dispose();

  // Front heritage tackle medallion decal & back buoyancy rating badge
  const matFrontDecal = makeCanvasDecal('mat_bobber_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO.4', cx, cy - 12, w * 0.56);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('COZY', cx, cy + 22, w * 0.56);
  }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.12 });

  mountSurfaceDecal('bobber_crest_decal', upperMesh, matFrontDecal, [0.068 * S, 0.068 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.002 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: bobberPivot
  });

  const matBackDecal = makeCanvasDecal('mat_bobber_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2E333B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 9;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('14g', cx, cy + 2, w * 0.58);
  }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.18 });

  mountSurfaceDecal('bobber_back_gauge_decal', upperMesh, matBackDecal, [0.056 * S, 0.056 * S], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, 0.002 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: bobberPivot
  });

  // Top brass crown ferrule embedded into upper dome
  const bushingPts = [
    [0, -0.014 * S],
    [L.rBushing * 1.12, -0.014 * S],
    [L.rBushing * 1.08, 0.004 * S],
    [L.rBushing * 0.92, 0.012 * S],
    [L.rBushing * 0.96, L.bushingH - 0.004 * S],
    [L.rBushing * 0.78, L.bushingH],
    [0, L.bushingH]
  ];
  const bushingGeo = makeLatheProfile(bushingPts, lodSeg(18, 12));
  const bushingMesh = markNamedPart(makeMesh('bobber_top_bushing', bushingGeo, matBrass));
  bushingMesh.position.set(0, L.rBodyY - 0.006 * S, 0);
  bobberPivot.add(bushingMesh);
  bushingGeo.dispose();

  // Articulated top spring-release plunger (prismatic slide)
  const clipPlungerPivot = markNamedPart(mountPivotAtLocal('clip_plunger_pivot', bobberPivot, [0, L.topPlungerY, 0], {
    role: 'spring_plunger',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [-0.016 * S, 0] },
    defaultOpenRatio: 0
  }));

  const plungerStemPts = [
    [0, -0.010 * S],
    [L.rPlunger * 0.72, -0.010 * S],
    [L.rPlunger * 0.72, L.plungerH * 0.65],
    [L.rPlunger * 1.08, L.plungerH * 0.72],
    [L.rPlunger * 1.12, L.plungerH * 0.92],
    [L.rPlunger * 0.92, L.plungerH],
    [0, L.plungerH]
  ];
  const plungerStemGeo = makeLatheProfile(plungerStemPts, lodSeg(18, 12));
  const plungerStem = markNamedPart(makeMesh('bobber_plunger_stem', plungerStemGeo, matLower));
  clipPlungerPivot.add(plungerStem);
  plungerStemGeo.dispose();

  const plungerCapPts = [
    [0, L.plungerH * 0.86],
    [L.rPlunger * 1.18, L.plungerH * 0.86],
    [L.rPlunger * 1.18, L.plungerH * 1.04],
    [L.rPlunger * 0.96, L.plungerH * 1.14],
    [0, L.plungerH * 1.14]
  ];
  const plungerCapGeo = makeLatheProfile(plungerCapPts, lodSeg(18, 12));
  const plungerCap = makeMesh('bobber_plunger_cap', plungerCapGeo, matBrass);
  clipPlungerPivot.add(plungerCap);
  plungerCapGeo.dispose();

  // Asymmetric side wire line-clip hook on plunger (+X)
  const topHookPts = [
    [0.008 * S, L.plungerH * 0.52, 0],
    [0.026 * S, L.plungerH * 0.62, 0.004 * S],
    [0.036 * S, L.plungerH * 0.86, 0.002 * S],
    [0.028 * S, L.plungerH * 1.08, -0.004 * S],
    [0.012 * S, L.plungerH * 0.96, -0.004 * S]
  ];
  const topHookGeo = makeTaperedTube(topHookPts, 0.0045 * S, 12, 8, { capEnds: true });
  const topHookMesh = markNamedPart(makeMesh('bobber_top_hook_eye', topHookGeo, matSteel));
  clipPlungerPivot.add(topHookMesh);
  topHookGeo.dispose();

  // Optional high-visibility sighting antenna + localized night-glow bite core
  if (hasGlowAntenna) {
    const antBaseY = L.plungerH * 1.04;
    const antCollarPts = [
      [0, antBaseY - 0.006 * S],
      [L.rMastBase * 1.45, antBaseY - 0.006 * S],
      [L.rMastBase * 1.35, antBaseY + 0.014 * S],
      [L.rMastBase * 1.05, antBaseY + 0.020 * S],
      [0, antBaseY + 0.020 * S]
    ];
    const antCollarGeo = makeLatheProfile(antCollarPts, lodSeg(14, 10));
    const antCollar = makeMesh('bobber_antenna_collar', antCollarGeo, matCork);
    clipPlungerPivot.add(antCollar);
    antCollarGeo.dispose();

    const mastPts = [
      [0, antBaseY + 0.010 * S],
      [L.rMastBase, antBaseY + 0.010 * S],
      [L.rMastBase * 0.90, antBaseY + L.mastH * 0.45],
      [L.rMastTip, antBaseY + L.mastH],
      [0, antBaseY + L.mastH]
    ];
    const mastGeo = makeLatheProfile(mastPts, lodSeg(14, 10));
    const mastMesh = markNamedPart(makeMesh('bobber_antenna_mast', mastGeo, matLower));
    clipPlungerPivot.add(mastMesh);
    mastGeo.dispose();

    for (const [bIdx, frac] of [[1, 0.34], [2, 0.68]]) {
      const rBand = L.rMastBase + (L.rMastTip - L.rMastBase) * frac + 0.0028 * S;
      const bandPts = [
        [0, -0.012 * S],
        [rBand, -0.010 * S],
        [rBand + 0.001 * S, 0],
        [rBand, 0.010 * S],
        [0, 0.012 * S]
      ];
      const bandGeo = makeLatheProfile(bandPts, lodSeg(14, 10));
      const bandMesh = makeMesh(`bobber_sight_band_${bIdx}`, bandGeo, matRed);
      bandMesh.position.set(0, antBaseY + L.mastH * frac, 0);
      clipPlungerPivot.add(bandMesh);
      bandGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', clipPlungerPivot, [0, antBaseY + L.mastH + L.rGlowBead * 0.55, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] }
    }));

    const glowBeadGeo = makeSmoothBlob(L.rGlowBead, {
      wSeg: 14, hSeg: 10, amp: 0.02, freq: 2.0, scaleX: 0.92, scaleY: 1.18, scaleZ: 0.92, seed: 3
    });
    const glowBead = markNamedPart(makeMesh('bobber_glow_bead', glowBeadGeo, matGlow, false));
    corePivot.add(glowBead);
    glowBeadGeo.dispose();

    const capsulePts = [
      [0, -L.rGlowBead * 1.15],
      [L.rGlowBead * 1.18, -L.rGlowBead * 0.95],
      [L.rGlowBead * 1.28, 0],
      [L.rGlowBead * 1.02, L.rGlowBead * 1.18],
      [0, L.rGlowBead * 1.48]
    ];
    const capsuleGeo = makeLatheProfile(capsulePts, lodSeg(16, 10));
    const capsuleMesh = makeMesh('bobber_glow_capsule', capsuleGeo, matGlass, false);
    corePivot.add(capsuleMesh);
    capsuleGeo.dispose();
  }

  // Bottom weighted brass ferrule & flared keel foot (flat bottom at y = L.keelBotY)
  const botFerrulePts = [
    [0, -L.rBodyY - 0.022 * S],
    [L.rKeelTop * 0.92, -L.rBodyY - 0.022 * S],
    [L.rKeelTop * 1.12, -L.rBodyY - 0.008 * S],
    [L.rKeelTop * 1.16, -L.rBodyY + 0.012 * S],
    [0, -L.rBodyY + 0.014 * S]
  ];
  const botFerruleGeo = makeLatheProfile(botFerrulePts, lodSeg(18, 12));
  const botFerrule = markNamedPart(makeMesh('bobber_bottom_ferrule', botFerruleGeo, matBrass));
  bobberPivot.add(botFerrule);
  botFerruleGeo.dispose();

  const keelPts = [
    [0, L.keelBotY],
    [L.rFoot * 0.94, L.keelBotY],
    [L.rFoot, L.keelBotY + 0.010 * S],
    [L.rFoot * 0.86, L.keelBotY + 0.024 * S],
    [L.rKeelTop * 0.56, L.keelBotY + 0.042 * S],
    [L.rKeelTop * 0.52, -L.rBodyY - 0.016 * S],
    [0, -L.rBodyY - 0.014 * S]
  ];
  const keelGeo = makeLatheProfile(keelPts, lodSeg(18, 12));
  const keelMesh = markNamedPart(makeMesh('bobber_keel_stem', keelGeo, matBrass));
  bobberPivot.add(keelMesh);
  keelGeo.dispose();

  // Helical stainless spring coil wrapped neatly around keel waist
  const springGeo = wrapRibbonOnSurface(
    L.rKeelTop * 0.58,
    L.keelBotY + 0.036 * S,
    -L.rBodyY - 0.020 * S,
    { turns: 3.5, samples: 40, thickness: 0.0042 * S, width: 0.0042 * S, embed: 0.0005 * S, profile: 'round' }
  );
  const springMesh = markNamedPart(makeMesh('bobber_bottom_spring_coil', springGeo, matSteel));
  bobberPivot.add(springMesh);
  springGeo.dispose();

  // Lower curved spring-wire line retention hook (-X side)
  const botHookPts = [
    [-L.rKeelTop * 0.45, -L.rBodyY - 0.024 * S, 0],
    [-L.rKeelTop * 1.15, -L.rBodyY - 0.036 * S, 0.005 * S],
    [-L.rKeelTop * 1.25, -L.rBodyY - 0.058 * S, 0.002 * S],
    [-L.rKeelTop * 0.82, -L.rBodyY - 0.068 * S, -0.004 * S],
    [-L.rKeelTop * 0.48, -L.rBodyY - 0.054 * S, -0.004 * S]
  ];
  const botHookGeo = makeTaperedTube(botHookPts, 0.0042 * S, 12, 8, { capEnds: true });
  const botHookMesh = makeMesh('bobber_bottom_clip_hook', botHookGeo, matSteel);
  bobberPivot.add(botHookMesh);
  botHookGeo.dispose();

  // Optional braided line spool, brass barrel swivel & split-shot sinker beads (+X/+Z side, strictly above floor)
  if (hasSwivelRig) {
    const lineSpoolGeo = wrapRibbonOnSurface(
      L.rFoot * 0.72,
      L.keelBotY + 0.018 * S,
      L.keelBotY + 0.034 * S,
      { turns: 2.5, samples: 30, thickness: 0.0038 * S, width: 0.0038 * S, embed: 0.0006 * S, profile: 'round' }
    );
    const lineSpool = markNamedPart(makeMesh('bobber_line_wrap', lineSpoolGeo, matLine));
    bobberPivot.add(lineSpool);
    lineSpoolGeo.dispose();

    const tetherPts = [
      [L.rKeelTop * 0.55, -L.rBodyY - 0.024 * S, 0.006 * S],
      [L.rKeelTop * 1.38, -L.rBodyY - 0.034 * S, 0.024 * S],
      [L.rKeelTop * 1.62, L.keelBotY + 0.044 * S, 0.028 * S],
      [L.rFoot * 1.28, L.keelBotY + 0.024 * S, 0.014 * S],
      [L.rFoot * 0.65, L.keelBotY + 0.024 * S, 0.004 * S]
    ];
    const tetherGeo = makeTaperedTube(tetherPts, 0.0036 * S, 16, 8, { capEnds: true });
    const tetherMesh = makeMesh('bobber_side_tether_line', tetherGeo, matLine);
    bobberPivot.add(tetherMesh);
    tetherGeo.dispose();

    const swivelPos = [L.rKeelTop * 1.62, L.keelBotY + 0.044 * S, 0.028 * S];
    const swivelPts = [
      [0, -0.016 * S],
      [0.009 * S, -0.014 * S],
      [0.012 * S, 0],
      [0.009 * S, 0.014 * S],
      [0, 0.016 * S]
    ];
    const swivelGeo = bakeConvexEdgeHighlight(makeLatheProfile(swivelPts, 12));
    const swivelMesh = markNamedPart(makeMesh('bobber_barrel_swivel', swivelGeo, matBrass));
    swivelMesh.position.set(swivelPos[0], swivelPos[1], swivelPos[2]);
    bobberPivot.add(swivelMesh);
    swivelGeo.dispose();

    const eyeGeo = new THREE.TorusGeometry(0.0075 * S, 0.0024 * S, 6, 12);
    for (const [eTag, ey] of [['top', 0.018 * S], ['bot', -0.018 * S]]) {
      const eye = makeMesh(`bobber_swivel_eye_${eTag}`, eyeGeo, matSteel);
      eye.position.set(swivelPos[0], swivelPos[1] + ey, swivelPos[2]);
      bobberPivot.add(eye);
    }
    eyeGeo.dispose();

    const shotGeo = makeSmoothBlob(0.0115 * S, {
      wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.5, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.0, seed: 11
    });
    const shotPositions = [
      [L.rFoot * 1.24, L.keelBotY + 0.024 * S, 0.014 * S],
      [L.rKeelTop * 1.34, -L.rBodyY - 0.034 * S, 0.024 * S]
    ];
    for (let si = 0; si < shotPositions.length; si++) {
      const sp = shotPositions[si];
      const shot = makeMesh(`bobber_split_shot_${si + 1}`, shotGeo, matSteel);
      shot.position.set(sp[0], sp[1], sp[2]);
      bobberPivot.add(shot);
    }
    shotGeo.dispose();
  }

  addSocket('line_attach_top', clipPlungerPivot, [0.026 * S, L.plungerH * 0.92, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small'],
    provides: 'prop_small'
  });
  addSocket('line_attach_bottom', bobberPivot, [0, L.keelBotY, 0], [Math.PI, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', bobberPivot, [0, L.topTipY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(bobberPivot, {
    name: 'col_bobber_body',
    type: 'capsule',
    parentNode: bobberPivot,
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