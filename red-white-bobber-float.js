// Asset: red_white_bobber_float | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Blueprint: Classic glossy red-and-white snap-on fishing bobber with cork collar, helical spring clip, weighted brass keel, optional sight antenna & night glow tip, and cozy water-ripple diorama base.

export const meta = {
  id: 'red_white_bobber_float',
  name: 'Red White Bobber Float',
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
  affordances: ['placeable_floor', 'bobbing_float', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['fishing', 'bobber', 'float', 'cozy', 'tackle', 'water', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Geometric center of the bobber float for handheld pickup or waterline attachment',
    top_stack: 'Top beacon tip for status markers or bite-alert VFX',
    bottom_tackle: 'Lower weighted keel anchor for fishing line or sinker attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red_white',
      options: ['classic_red_white', 'hi_vis_chartreuse', 'vintage_cork_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.13,
      min: 0.10,
      max: 0.17,
      step: 0.01
    },
    hasAntenna: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRippleBase: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Red-White Float',
      values: { colorway: 'classic_red_white', accentColor: '', bodyRadius: 0.13, hasAntenna: true, hasRippleBase: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Snap Bobber',
      values: { colorway: 'classic_red_white', accentColor: '', bodyRadius: 0.10, hasAntenna: false, hasRippleBase: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Jumbo Pike Float',
      values: { colorway: 'vintage_cork_crimson', accentColor: '', bodyRadius: 0.17, hasAntenna: true, hasRippleBase: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Glow Bobber',
      values: { colorway: 'hi_vis_chartreuse', accentColor: '#00E5FF', bodyRadius: 0.14, hasAntenna: true, hasRippleBase: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Antenna Waggler',
      values: { colorway: 'vintage_cork_crimson', accentColor: '#FF9E2C', bodyRadius: 0.11, hasAntenna: true, hasRippleBase: false, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'wooden_fishing_rod',
    'cozy_tackle_box',
    'woven_fishing_creel',
    'dockside_lantern_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red_white', 'hi_vis_chartreuse', 'vintage_cork_crimson'], 'classic_red_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyRadius = clamp(options.bodyRadius, 0.10, 0.17, 0.13);
  const hasAntenna = options.hasAntenna !== undefined ? Boolean(options.hasAntenna) : true;
  const hasRippleBase = options.hasRippleBase !== undefined ? Boolean(options.hasRippleBase) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyRadius, hasAntenna, hasRippleBase, nightMode, scale: scaleVal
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
    classic_red_white: {
      topDome: '#D6333F',
      botDome: '#F6F2E8',
      gasket: '#2F3640',
      cork: '#B88958',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      stripe: '#FFCC33',
      glow: '#FF9E2C',
      water: '#3EA8C9',
      foam: '#EAF7FB'
    },
    hi_vis_chartreuse: {
      topDome: '#F04A2B',
      botDome: '#F2F7D2',
      gasket: '#272E38',
      cork: '#A87C4F',
      brass: '#C99A44',
      steel: '#C4D0DC',
      stripe: '#C6F23D',
      glow: '#00E5FF',
      water: '#2F95B8',
      foam: '#E6F9FF'
    },
    vintage_cork_crimson: {
      topDome: '#A82636',
      botDome: '#EFE4CE',
      gasket: '#3C2D23',
      cork: '#C2905B',
      brass: '#C6923A',
      steel: '#9EAAB6',
      stripe: '#F2B84B',
      glow: '#FFB347',
      water: '#3A8CA3',
      foam: '#F0F6F2'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBody = bodyRadius * S;
  const yStretch = 1.04;
  const gasketHalfH = 0.011 * S;
  const puckH = 0.032 * S;
  const rPuck = rBody * 1.42;
  const keelBotLocalY = -rBody * 1.62;
  const bobberCenterY = hasRippleBase ? (puckH - 0.010 * S - keelBotLocalY) : (-keelBotLocalY);
  const topButtonTopY = rBody * 1.54;
  const antennaTopY = rBody * 2.52;
  const glowTipLocalY = hasAntenna ? (antennaTopY + 0.018 * S) : (topButtonTopY + 0.014 * S);
  const topSocketLocalY = glowTipLocalY + (hasAntenna ? 0.030 * S : 0.034 * S);

  const L = strictLayout({
    S, rBody, yStretch, gasketHalfH, puckH, rPuck,
    keelBotLocalY, bobberCenterY, topButtonTopY, antennaTopY,
    glowTipLocalY, topSocketLocalY, hasAntenna, hasRippleBase
  });

  const matRedDome = makeMat('mat_bobber_red', 'primary_surface', {
    color: pal.topDome,
    roughness: 0.20,
    metalness: 0.04,
    clearcoat: 0.65,
    clearcoatRoughness: 0.14,
    hdrClearcoat: 0.85,
    aoMode: 'warm',
    weathering: roleProfile.weatheringPreset
  });
  const matWhiteDome = makeMat('mat_bobber_white', 'primary_surface', {
    color: pal.botDome,
    roughness: 0.22,
    metalness: 0.03,
    clearcoat: 0.60,
    clearcoatRoughness: 0.16,
    hdrClearcoat: 0.80,
    aoMode: 'warm',
    weathering: roleProfile.weatheringPreset
  });
  const matGasket = makeMat('mat_bobber_gasket', 'secondary_trim', {
    color: pal.gasket,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matCork = makeMat('mat_bobber_cork', 'wood_natural', {
    color: pal.cork,
    roughness: 0.84,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cork',
    aoMode: 'warm'
  });
  const matBrass = makeMat('mat_bobber_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_bobber_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matStripe = makeMat('mat_bobber_stripe', 'cloth_accent', {
    color: pal.stripe,
    roughness: 0.30,
    metalness: 0.04
  });
  const matGlass = makeMat('mat_bobber_glass', 'glass_clear', {
    color: '#DDF4FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.40,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlowCore = makeMat('mat_bobber_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matWater = makeMat('mat_bobber_water', 'secondary_trim', {
    color: pal.water,
    roughness: 0.14,
    metalness: 0.08,
    clearcoat: 0.70,
    clearcoatRoughness: 0.10,
    aoMode: 'cool'
  });
  const matFoam = makeMat('mat_bobber_foam', 'cloth_accent', {
    color: pal.foam,
    roughness: 0.56,
    metalness: 0.02,
    aoMode: 'cool'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bobber_red) matByName.mat_bobber_red.color.set(p.topDome);
    if (matByName.mat_bobber_white) matByName.mat_bobber_white.color.set(p.botDome);
    if (matByName.mat_bobber_gasket) matByName.mat_bobber_gasket.color.set(p.gasket);
    if (matByName.mat_bobber_cork) matByName.mat_bobber_cork.color.set(p.cork);
    if (matByName.mat_bobber_brass) matByName.mat_bobber_brass.color.set(p.brass);
    if (matByName.mat_bobber_steel) matByName.mat_bobber_steel.color.set(p.steel);
    if (matByName.mat_bobber_stripe) matByName.mat_bobber_stripe.color.set(p.stripe);
    if (matByName.mat_bobber_water) matByName.mat_bobber_water.color.set(p.water);
    if (matByName.mat_bobber_foam) matByName.mat_bobber_foam.color.set(p.foam);
    if (matByName.mat_bobber_glow) {
      matByName.mat_bobber_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bobber_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_bobber_glow, gHex, 1.45);
    }
  });

  const bobberPivot = markNamedPart(mountPivotAtLocal('bobber_pivot', animGroup, [0, L.bobberCenterY, 0], {
    role: 'bobber_float',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-22, 22], y: [-180, 180], z: [-22, 22] },
    idleMotion: { bobAmpMeters: 0.026 * S, bobHz: 0.85, swayAmpDeg: 7.0, swayHz: 0.55 }
  }));

  const radialMain = lodSeg(28, 16);
  const arcSteps = 12;

  const upperPts = [[0, L.gasketHalfH * 0.72]];
  for (let i = 0; i <= arcSteps; i++) {
    const t = i / arcSteps;
    const ang = t * (Math.PI * 0.5);
    const rx = Math.cos(ang) * L.rBody;
    const ry = L.gasketHalfH * 0.72 + Math.sin(ang) * (L.rBody * L.yStretch - L.gasketHalfH * 0.72);
    upperPts.push([Math.max(0.0001, rx), ry]);
  }
  upperPts[upperPts.length - 1] = [0, L.rBody * L.yStretch];
  const upperGeo = makeLatheProfile(upperPts, radialMain);
  const upperDome = markNamedPart(makeMesh('bobber_upper_dome', upperGeo, matRedDome));
  bobberPivot.add(upperDome);
  upperGeo.dispose();

  const lowerPts = [[0, -L.rBody * L.yStretch]];
  for (let i = 0; i <= arcSteps; i++) {
    const t = i / arcSteps;
    const ang = -Math.PI * 0.5 + t * (Math.PI * 0.5);
    const rx = Math.cos(ang) * L.rBody;
    const ry = -L.gasketHalfH * 0.72 + Math.sin(ang) * (L.rBody * L.yStretch - L.gasketHalfH * 0.72);
    lowerPts.push([Math.max(0.0001, rx), ry]);
  }
  lowerPts.push([0, -L.gasketHalfH * 0.72]);
  const lowerGeo = makeLatheProfile(lowerPts, radialMain);
  const lowerDome = markNamedPart(makeMesh('bobber_lower_dome', lowerGeo, matWhiteDome));
  bobberPivot.add(lowerDome);
  lowerGeo.dispose();

  const rGasket = L.rBody + 0.0055 * S;
  const gasketGeo = makeLatheProfile([
    [0, -L.gasketHalfH],
    [rGasket * 0.96, -L.gasketHalfH],
    [rGasket, -L.gasketHalfH * 0.45],
    [rGasket, L.gasketHalfH * 0.45],
    [rGasket * 0.96, L.gasketHalfH],
    [0, L.gasketHalfH]
  ], radialMain);
  const gasketMesh = markNamedPart(makeMesh('bobber_equator_band', gasketGeo, matGasket));
  bobberPivot.add(gasketMesh);
  gasketGeo.dispose();

  const rRivet = 0.0062 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rivet = makeMesh(`bobber_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.sin(ang) * (rGasket + 0.001 * S), 0, Math.cos(ang) * (rGasket + 0.001 * S));
    bobberPivot.add(rivet);
  }
  rivetGeo.dispose();

  const sideClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.036 * S, 0.028 * S, 0.005 * S, 2, 2.5));
  const sideClasp = markNamedPart(makeMesh('bobber_side_clasp', sideClaspGeo, matBrass));
  sideClasp.position.set(rGasket + 0.004 * S, 0, 0);
  bobberPivot.add(sideClasp);
  sideClaspGeo.dispose();

  const sideEyeGeo = new THREE.TorusGeometry(0.011 * S, 0.0032 * S, 8, 12);
  const sideEye = makeMesh('bobber_side_line_eye', sideEyeGeo, matSteel);
  sideEye.rotation.y = Math.PI * 0.5;
  sideEye.position.set(rGasket + 0.016 * S, 0, 0);
  bobberPivot.add(sideEye);
  sideEyeGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.026 * S, 0.012 * S, 0.004 * S, 2, 2.4));
  const rearPlate = makeMesh('bobber_rear_plate', rearPlateGeo, matBrass);
  rearPlate.position.set(0, 0, -(rGasket + 0.002 * S));
  bobberPivot.add(rearPlate);
  rearPlateGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_bobber_badge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#C9963B';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#B82936';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 14, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B333E';
    ctx2d.beginPath();
    ctx2d.ellipse(cx - 8, cy - 12, 34, 15, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(cx + 20, cy - 12);
    ctx2d.lineTo(cx + 42, cy - 26);
    ctx2d.lineTo(cx + 42, cy + 2);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx - 24, cy - 15, 4, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#B82936';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO.4', cx, cy + 32, w * 0.62);
  }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.10 });

  mountSurfaceDecal('bobber_front_badge', upperDome, matBadgeDecal, [L.rBody * 0.58, L.rBody * 0.58], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.008 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: bobberPivot
  });

  const corkGeo = makeLatheProfile([
    [0, L.rBody * 0.84],
    [L.rBody * 0.44, L.rBody * 0.84],
    [L.rBody * 0.42, L.rBody * 0.96],
    [L.rBody * 0.34, L.rBody * 1.06],
    [L.rBody * 0.28, L.rBody * 1.10],
    [0, L.rBody * 1.10]
  ], lodSeg(20, 12));
  const corkCollar = markNamedPart(makeMesh('bobber_cork_collar', corkGeo, matCork));
  bobberPivot.add(corkCollar);
  corkGeo.dispose();

  const topStemGeo = makeLatheProfile([
    [0, L.rBody * 1.02],
    [L.rBody * 0.24, L.rBody * 1.02],
    [L.rBody * 0.23, L.rBody * 1.20],
    [L.rBody * 0.16, L.rBody * 1.24],
    [L.rBody * 0.11, L.rBody * 1.24],
    [L.rBody * 0.11, L.rBody * 1.46],
    [0, L.rBody * 1.46]
  ], lodSeg(18, 12));
  const topStem = markNamedPart(makeMesh('top_stem_housing', topStemGeo, matGasket));
  bobberPivot.add(topStem);
  topStemGeo.dispose();

  const springPts = [];
  const springTurns = 3.5;
  const springSamples = 28;
  const rCoil = L.rBody * 0.155;
  const springY0 = L.rBody * 1.21;
  const springY1 = L.rBody * 1.38;
  for (let i = 0; i <= springSamples; i++) {
    const t = i / springSamples;
    const ang = t * springTurns * Math.PI * 2;
    springPts.push([Math.cos(ang) * rCoil, springY0 + t * (springY1 - springY0), Math.sin(ang) * rCoil]);
  }
  const springGeo = makeTaperedTube(springPts, 0.0044 * S, lodSeg(28, 18), 6, { capEnds: true });
  const springMesh = markNamedPart(makeMesh('top_spring_coil', springGeo, matBrass));
  bobberPivot.add(springMesh);
  springGeo.dispose();

  const pushBtnGeo = makeLatheProfile([
    [0, L.rBody * 1.35],
    [L.rBody * 0.20, L.rBody * 1.35],
    [L.rBody * 0.22, L.rBody * 1.42],
    [L.rBody * 0.22, L.rBody * 1.50],
    [L.rBody * 0.16, L.topButtonTopY],
    [0, L.topButtonTopY]
  ], lodSeg(20, 12));
  const pushBtn = markNamedPart(makeMesh('top_push_button', pushBtnGeo, matRedDome));
  bobberPivot.add(pushBtn);
  pushBtnGeo.dispose();

  const topHookGeo = makeTaperedTube([
    [0.004 * S, L.rBody * 1.15, L.rBody * 0.14],
    [0.012 * S, L.rBody * 1.20, L.rBody * 0.29],
    [0.010 * S, L.rBody * 1.34, L.rBody * 0.34],
    [0.004 * S, L.rBody * 1.41, L.rBody * 0.25],
    [0.0, L.rBody * 1.36, L.rBody * 0.16]
  ], 0.0046 * S, 14, 6, { capEnds: true });
  const topHook = markNamedPart(makeMesh('top_line_hook', topHookGeo, matSteel));
  bobberPivot.add(topHook);
  topHookGeo.dispose();

  if (L.hasAntenna) {
    const antCollarGeo = makeLatheProfile([
      [0, L.topButtonTopY - 0.008 * S],
      [L.rBody * 0.13, L.topButtonTopY - 0.008 * S],
      [L.rBody * 0.11, L.topButtonTopY + 0.018 * S],
      [0, L.topButtonTopY + 0.018 * S]
    ], lodSeg(16, 10));
    const antCollar = makeMesh('antenna_base_collar', antCollarGeo, matBrass);
    bobberPivot.add(antCollar);
    antCollarGeo.dispose();

    const rMastBot = 0.011 * S;
    const rMastTop = 0.0085 * S;
    const mastGeo = makeLatheProfile([
      [0, L.topButtonTopY + 0.008 * S],
      [rMastBot, L.topButtonTopY + 0.008 * S],
      [rMastTop, L.antennaTopY],
      [0, L.antennaTopY]
    ], lodSeg(16, 10));
    const mastMesh = markNamedPart(makeMesh('antenna_mast', mastGeo, matWhiteDome));
    bobberPivot.add(mastMesh);
    mastGeo.dispose();

    const bandSpan = L.antennaTopY - (L.topButtonTopY + 0.030 * S);
    for (let bi = 0; bi < 3; bi++) {
      const y0 = L.topButtonTopY + 0.025 * S + bi * (bandSpan * 0.31);
      const y1 = y0 + bandSpan * 0.17;
      const rBand = (rMastBot * (1 - bi * 0.08)) + 0.0028 * S;
      const bandGeo = makeLatheProfile([
        [0, y0], [rBand, y0], [rBand, y1], [0, y1]
      ], lodSeg(14, 10));
      const bandMat = bi === 1 ? matStripe : matRedDome;
      const bandMesh = makeMesh(`antenna_band_${bi + 1}`, bandGeo, bandMat);
      bobberPivot.add(bandMesh);
      bandGeo.dispose();
    }
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', bobberPivot, [0, L.glowTipLocalY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const rGlowCore = L.hasAntenna ? 0.016 * S : 0.020 * S;
  const rGlowLens = L.hasAntenna ? 0.022 * S : 0.027 * S;

  const bezelGeo = makeLatheProfile([
    [0, -0.014 * S],
    [rGlowLens * 1.08, -0.014 * S],
    [rGlowLens * 1.12, -0.004 * S],
    [rGlowLens * 0.96, 0.002 * S],
    [0, 0.002 * S]
  ], lodSeg(16, 10));
  const bezelMesh = makeMesh('glow_bezel_ring', bezelGeo, matBrass);
  corePivot.add(bezelMesh);
  bezelGeo.dispose();

  const glowCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rGlowCore, 1)));
  const glowCore = markNamedPart(makeMesh('glow_core_gem', glowCoreGeo, matGlowCore, false));
  glowCore.position.set(0, 0.006 * S, 0);
  corePivot.add(glowCore);
  glowCoreGeo.dispose();

  const lensPts = [[0, -0.003 * S], [rGlowLens, -0.003 * S]];
  for (let i = 1; i <= 8; i++) {
    const a = (i / 8) * (Math.PI * 0.5);
    lensPts.push([Math.max(0.0001, Math.cos(a) * rGlowLens), -0.003 * S + Math.sin(a) * (rGlowLens * 1.25)]);
  }
  lensPts[lensPts.length - 1] = [0, -0.003 * S + rGlowLens * 1.25];
  const lensGeo = makeLatheProfile(lensPts, lodSeg(18, 12));
  const lensMesh = markNamedPart(makeMesh('glow_lens_cap', lensGeo, matGlass, false));
  corePivot.add(lensMesh);
  lensGeo.dispose();

  const botStemGeo = makeLatheProfile([
    [0, -L.rBody * 1.36],
    [L.rBody * 0.16, -L.rBody * 1.36],
    [L.rBody * 0.22, -L.rBody * 1.12],
    [L.rBody * 0.30, -L.rBody * 0.92],
    [0, -L.rBody * 0.92]
  ], lodSeg(18, 12));
  const botStem = markNamedPart(makeMesh('bottom_stem', botStemGeo, matWhiteDome));
  bobberPivot.add(botStem);
  botStemGeo.dispose();

  const weightGeo = makeLatheProfile([
    [0, -L.rBody * 1.47],
    [L.rBody * 0.25, -L.rBody * 1.47],
    [L.rBody * 0.28, -L.rBody * 1.41],
    [L.rBody * 0.28, -L.rBody * 1.31],
    [L.rBody * 0.24, -L.rBody * 1.25],
    [0, -L.rBody * 1.25]
  ], lodSeg(20, 12));
  const weightCollar = markNamedPart(makeMesh('bottom_weight_collar', weightGeo, matBrass));
  bobberPivot.add(weightCollar);
  weightGeo.dispose();

  const keelFootGeo = makeLatheProfile([
    [0, L.keelBotLocalY],
    [L.rBody * 0.23, L.keelBotLocalY],
    [L.rBody * 0.25, L.keelBotLocalY + 0.010 * S],
    [L.rBody * 0.20, -L.rBody * 1.43],
    [0, -L.rBody * 1.43]
  ], lodSeg(18, 12));
  const keelFoot = markNamedPart(makeMesh('bottom_keel_foot', keelFootGeo, matGasket));
  bobberPivot.add(keelFoot);
  keelFootGeo.dispose();

  const botHookGeo = makeTaperedTube([
    [0, -L.rBody * 1.16, -L.rBody * 0.16],
    [0, -L.rBody * 1.22, -L.rBody * 0.30],
    [0, -L.rBody * 1.35, -L.rBody * 0.31],
    [0, -L.rBody * 1.38, -L.rBody * 0.20]
  ], 0.0044 * S, 12, 6, { capEnds: true });
  const botHook = markNamedPart(makeMesh('bottom_line_hook', botHookGeo, matSteel));
  bobberPivot.add(botHook);
  botHookGeo.dispose();

  const swivelRingGeo = new THREE.TorusGeometry(0.010 * S, 0.0030 * S, 8, 12);
  const swivelTop = makeMesh('swivel_ring_top', swivelRingGeo, matSteel);
  swivelTop.position.set(L.rBody * 0.29, -L.rBody * 1.36, 0);
  bobberPivot.add(swivelTop);

  const swivelBarrelGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.007 * S, -0.010 * S],
    [0.009 * S, 0],
    [0.007 * S, 0.010 * S],
    [0, 0.012 * S]
  ], 10);
  const swivelBarrel = makeMesh('swivel_barrel', swivelBarrelGeo, matBrass);
  swivelBarrel.rotation.z = -Math.PI * 0.35;
  swivelBarrel.position.set(L.rBody * 0.36, -L.rBody * 1.43, 0);
  bobberPivot.add(swivelBarrel);
  swivelBarrelGeo.dispose();

  const swivelBot = makeMesh('swivel_ring_bot', swivelRingGeo, matSteel);
  swivelBot.rotation.y = Math.PI * 0.5;
  swivelBot.position.set(L.rBody * 0.43, -L.rBody * 1.49, 0);
  bobberPivot.add(swivelBot);
  swivelRingGeo.dispose();

  if (L.hasRippleBase) {
    const rippleGroup = makeGroup('water_ripple_base');
    animGroup.add(rippleGroup);

    const puckGeo = makeLatheProfile([
      [0, 0],
      [L.rPuck * 0.94, 0],
      [L.rPuck, L.puckH * 0.42],
      [L.rPuck * 0.96, L.puckH * 0.88],
      [L.rPuck * 0.72, L.puckH],
      [L.rPuck * 0.34, L.puckH * 0.84],
      [0, L.puckH * 0.80]
    ], radialMain);
    const puckMesh = markNamedPart(makeMesh('water_ripple_puck', puckGeo, matWater));
    rippleGroup.add(puckMesh);
    puckGeo.dispose();

    for (const [idx, rRing, rTube] of [[1, L.rPuck * 0.54, 0.0085 * S], [2, L.rPuck * 0.84, 0.0068 * S]]) {
      const ringGeo = new THREE.TorusGeometry(rRing, rTube, 8, lodSeg(26, 16));
      const ringMesh = makeMesh(`water_ripple_ring_${idx}`, ringGeo, matWater);
      ringMesh.rotation.x = Math.PI * 0.5;
      ringMesh.position.set(0, L.puckH * 0.90, 0);
      rippleGroup.add(ringMesh);
      ringGeo.dispose();
    }

    for (let fi = 0; fi < 3; fi++) {
      const startAng = fi * ((Math.PI * 2) / 3) + 0.35;
      const rArc = fi % 2 === 0 ? L.rPuck * 0.55 : L.rPuck * 0.85;
      const foamPts = [];
      for (let s = 0; s <= 8; s++) {
        const a = startAng + (s / 8) * 0.85;
        foamPts.push([Math.cos(a) * rArc, L.puckH * 0.98, Math.sin(a) * rArc]);
      }
      const foamGeo = makeTaperedTube(foamPts, [0.0028 * S, 0.0055 * S, 0.0028 * S], 10, 6, { capEnds: true });
      const foamMesh = makeMesh(`water_foam_crest_${fi + 1}`, foamGeo, matFoam);
      rippleGroup.add(foamMesh);
      foamGeo.dispose();
    }

    const beadGeo = new THREE.SphereGeometry(0.009 * S, 10, 8);
    for (const [bi, ang, rad] of [[1, 0.8, L.rPuck * 0.72], [2, 2.7, L.rPuck * 0.66], [3, 4.9, L.rPuck * 0.78]]) {
      const bead = makeMesh(`water_splash_bead_${bi}`, beadGeo, matFoam);
      bead.scale.set(1.0, 0.75, 1.0);
      bead.position.set(Math.cos(ang) * rad, L.puckH * 0.96, Math.sin(ang) * rad);
      rippleGroup.add(bead);
    }
    beadGeo.dispose();

    addAutoCollider(rippleGroup, {
      name: 'col_water_base',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  addSocket('pickup_center', bobberPivot, [0, 0, 0], [0, 0, 0], {
    provides: 'pickup',
    accepts: ['vfx_status']
  });
  addSocket('top_stack', bobberPivot, [0, L.topSocketLocalY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('bottom_tackle', bobberPivot, [0, L.keelBotLocalY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(bobberPivot, {
    name: 'col_bobber_body',
    type: 'capsule',
    parentNode: bobberPivot,
    axis: 'y',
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