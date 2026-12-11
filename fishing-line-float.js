// Asset: fishing_line_float | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: static_diorama | Pivot: bottom-center
// Stylized cozy fishing bobber with cork belly, lacquered dome, brass keel, glow tip & optional line rig

export const meta = {
  id: 'fishing_line_float',
  name: 'Fishing Line Float',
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
  affordances: ['placeable_floor', 'fishing_tackle', 'buoyant_indicator', 'customizable_colorway'],
  sceneTags: ['fishing', 'float', 'bobber', 'tackle', 'cozy', 'outdoor', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial of the float antenna for bite-alert VFX or glowing status signifiers',
    slot_1: 'Lower keel swivel anchor for attaching hooks, bait charms, or sinker weights'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red',
      options: ['classic_red', 'kingfisher_teal', 'bamboo_cork']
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
      min: 0.09,
      max: 0.17,
      step: 0.01
    },
    antennaHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.14,
      max: 0.36,
      step: 0.02
    },
    hasLineRig: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Red Bobber',
      values: { colorway: 'classic_red', accentColor: '', bodyRadius: 0.13, antennaHeight: 0.24, hasLineRig: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Bamboo Quill',
      values: { colorway: 'bamboo_cork', accentColor: '', bodyRadius: 0.09, antennaHeight: 0.16, hasLineRig: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Kingfisher Float',
      values: { colorway: 'kingfisher_teal', accentColor: '', bodyRadius: 0.17, antennaHeight: 0.34, hasLineRig: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Glowstick Float',
      values: { colorway: 'classic_red', accentColor: '#00E5FF', bodyRadius: 0.13, antennaHeight: 0.28, hasLineRig: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Stream Waggler',
      values: { colorway: 'bamboo_cork', accentColor: '#FF9E2C', bodyRadius: 0.10, antennaHeight: 0.32, hasLineRig: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_fishing_rod',
    'cozy_tackle_box',
    'woven_fish_creel',
    'dockside_lantern_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red', 'kingfisher_teal', 'bamboo_cork'], 'classic_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyRadius = clamp(options.bodyRadius, 0.09, 0.17, 0.13);
  const antennaHeight = clamp(options.antennaHeight, 0.14, 0.36, 0.24);
  const hasLineRig = options.hasLineRig !== undefined ? Boolean(options.hasLineRig) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyRadius, antennaHeight, hasLineRig, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    classic_red: {
      dome: '#D63B3B',
      belly: '#F4E6C8',
      cork: '#B07B4B',
      stem: '#5C3A21',
      brass: '#D4A24C',
      stripeA: '#FFF6E5',
      stripeB: '#2E333B',
      line: '#C9B28B',
      glow: '#FF9E2C'
    },
    kingfisher_teal: {
      dome: '#288C96',
      belly: '#EFE9DC',
      cork: '#9E6E42',
      stem: '#463122',
      brass: '#D9AE5B',
      stripeA: '#FFF6E5',
      stripeB: '#E05A47',
      line: '#B8A88A',
      glow: '#00E5FF'
    },
    bamboo_cork: {
      dome: '#D98B2B',
      belly: '#C7965B',
      cork: '#A67240',
      stem: '#6E4726',
      brass: '#C99642',
      stripeA: '#FFF6E5',
      stripeB: '#C93B4B',
      line: '#D4C29E',
      glow: '#76FF03'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBelly = bodyRadius * S;
  const keelWeightH = 0.052 * S;
  const keelStemH = 0.085 * S;
  const bellyBotY = keelWeightH + keelStemH - 0.012 * S;
  const bellyH = 0.145 * S;
  const domeH = 0.135 * S;
  const equatorY = bellyBotY + bellyH;
  const domeTopY = equatorY + domeH;
  const antH = antennaHeight * S;
  const antBaseY = domeTopY - 0.008 * S;
  const glowBaseY = antBaseY + antH;
  const glowH = 0.056 * S;
  const glowTopY = glowBaseY + glowH;
  const rKeelBase = 0.044 * S;
  const rStem = 0.015 * S;
  const rAntBase = 0.022 * S;
  const rAntTip = 0.014 * S;
  const rGlow = 0.017 * S;
  const rCoil = rBelly * 0.88;

  const L = strictLayout({
    S,
    rBelly,
    keelWeightH,
    keelStemH,
    bellyBotY,
    bellyH,
    domeH,
    equatorY,
    domeTopY,
    antH,
    antBaseY,
    glowBaseY,
    glowH,
    glowTopY,
    rKeelBase,
    rStem,
    rAntBase,
    rAntTip,
    rGlow,
    rCoil
  });

  const matDome = makeMat('mat_float_dome', 'primary_surface', {
    color: pal.dome,
    roughness: 0.36,
    metalness: 0.04,
    clearcoat: 0.35,
    clearcoatRoughness: 0.22
  });
  const matBelly = makeMat('mat_float_belly', 'wood_natural', {
    color: pal.belly,
    roughness: 0.72,
    metalness: 0.02,
    microKind: 'cork',
    weathering: roleProfile.weatheringPreset
  });
  const matStem = makeMat('mat_float_stem', 'wood_natural', {
    color: pal.stem,
    roughness: 0.76,
    metalness: 0.02
  });
  const matBrass = makeMat('mat_float_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matStripeA = makeMat('mat_float_stripe_a', 'secondary_trim', {
    color: pal.stripeA,
    roughness: 0.42,
    metalness: 0.02
  });
  const matStripeB = makeMat('mat_float_stripe_b', 'secondary_trim', {
    color: pal.stripeB,
    roughness: 0.44,
    metalness: 0.04
  });
  const matLine = makeMat('mat_float_line', 'cloth_accent', {
    color: pal.line,
    roughness: 0.86,
    metalness: 0.0,
    microKind: 'woven_basket'
  });
  const matGlow = makeMat('mat_float_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_float_glass', 'glass_clear', {
    color: '#E6F7FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    side: THREE.FrontSide,
    depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_float_dome) matByName.mat_float_dome.color.set(p.dome);
    if (matByName.mat_float_belly) matByName.mat_float_belly.color.set(p.belly);
    if (matByName.mat_float_stem) matByName.mat_float_stem.color.set(p.stem);
    if (matByName.mat_float_brass) matByName.mat_float_brass.color.set(p.brass);
    if (matByName.mat_float_stripe_a) matByName.mat_float_stripe_a.color.set(p.stripeA);
    if (matByName.mat_float_stripe_b) matByName.mat_float_stripe_b.color.set(p.stripeB);
    if (matByName.mat_float_line) matByName.mat_float_line.color.set(p.line);
    if (matByName.mat_float_glow) {
      matByName.mat_float_glow.color.set(gHex);
      setDayEmissive(matByName.mat_float_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_float_glow, gHex, 1.45);
    }
  });

  const evalBodyR = (y) => {
    if (y <= L.bellyBotY) return L.rStem;
    if (y <= L.equatorY) {
      const u = (y - L.bellyBotY) / L.bellyH;
      return L.rStem + (L.rBelly - L.rStem) * Math.sin(u * Math.PI * 0.5);
    }
    if (y <= L.domeTopY) {
      const u = (y - L.equatorY) / L.domeH;
      return L.rAntBase + (L.rBelly - L.rAntBase) * Math.cos(u * Math.PI * 0.5);
    }
    return L.rAntTip;
  };

  // ---- Primary: Brass Keel Ballast, Wood Stem, Cork Belly & Painted Dome ----
  const keelWeightGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rKeelBase * 0.86, 0],
    [L.rKeelBase, L.keelWeightH * 0.34],
    [L.rKeelBase * 0.78, L.keelWeightH * 0.74],
    [L.rStem * 1.42, L.keelWeightH],
    [0, L.keelWeightH]
  ], 18));
  animGroup.add(markNamedPart(makeMesh('float_keel_weight', keelWeightGeo, matBrass)));
  keelWeightGeo.dispose();

  const keelCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.keelWeightH - 0.006 * S],
    [L.rStem * 1.62, L.keelWeightH - 0.004 * S],
    [L.rStem * 1.68, L.keelWeightH + 0.012 * S],
    [L.rStem * 1.24, L.keelWeightH + 0.018 * S],
    [0, L.keelWeightH + 0.018 * S]
  ], 16));
  animGroup.add(makeMesh('float_keel_collar', keelCollarGeo, matBrass));
  keelCollarGeo.dispose();

  const stemGeo = makeLatheProfile([
    [0, L.keelWeightH + 0.006 * S],
    [L.rStem * 0.92, L.keelWeightH + 0.006 * S],
    [L.rStem * 1.15, L.bellyBotY + 0.020 * S],
    [0, L.bellyBotY + 0.020 * S]
  ], 14);
  animGroup.add(markNamedPart(makeMesh('float_keel_stem', stemGeo, matStem)));
  stemGeo.dispose();

  const bellyPts = [[0, L.bellyBotY]];
  for (let i = 0; i <= 8; i++) {
    const u = i / 8;
    const y = L.bellyBotY + u * L.bellyH;
    const r = L.rStem * 1.35 + (L.rBelly - L.rStem * 1.35) * Math.pow(Math.sin(u * Math.PI * 0.5), 0.85);
    bellyPts.push([r, y]);
  }
  bellyPts.push([0, L.equatorY]);
  const bellyGeo = makeLatheProfile(bellyPts, 24);
  animGroup.add(markNamedPart(makeMesh('float_lower_belly', bellyGeo, matBelly)));
  bellyGeo.dispose();

  const domePts = [[0, L.equatorY - 0.006 * S]];
  for (let i = 0; i <= 8; i++) {
    const u = i / 8;
    const y = L.equatorY + u * L.domeH;
    const r = L.rAntBase * 1.25 + (L.rBelly - L.rAntBase * 1.25) * Math.pow(Math.cos(u * Math.PI * 0.5), 0.82);
    domePts.push([r, y]);
  }
  domePts.push([0, L.domeTopY]);
  const domeGeo = makeLatheProfile(domePts, 24);
  animGroup.add(markNamedPart(makeMesh('float_upper_dome', domeGeo, matDome)));
  domeGeo.dispose();

  // ---- Secondary: Stepped Brass Collars, Equatorial Band & Striped Antenna ----
  const bellyCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.bellyBotY - 0.008 * S],
    [L.rStem * 1.65, L.bellyBotY - 0.006 * S],
    [L.rStem * 2.15, L.bellyBotY + 0.012 * S],
    [L.rStem * 1.95, L.bellyBotY + 0.022 * S],
    [0, L.bellyBotY + 0.022 * S]
  ], 16));
  animGroup.add(makeMesh('float_belly_collar', bellyCollarGeo, matBrass));
  bellyCollarGeo.dispose();

  const eqBandH = 0.026 * S;
  const eqBandR = L.rBelly + 0.008 * S;
  const eqBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.equatorY - eqBandH * 0.5],
    [L.rBelly - 0.004 * S, L.equatorY - eqBandH * 0.5],
    [eqBandR, L.equatorY - eqBandH * 0.34],
    [eqBandR, L.equatorY + eqBandH * 0.34],
    [L.rBelly - 0.004 * S, L.equatorY + eqBandH * 0.5],
    [0, L.equatorY + eqBandH * 0.5]
  ], 24));
  animGroup.add(markNamedPart(makeMesh('float_equator_band', eqBandGeo, matBrass)));
  eqBandGeo.dispose();

  const shoulderCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.domeTopY - 0.014 * S],
    [L.rAntBase * 1.75, L.domeTopY - 0.012 * S],
    [L.rAntBase * 1.52, L.domeTopY + 0.012 * S],
    [L.rAntBase * 1.24, L.domeTopY + 0.022 * S],
    [0, L.domeTopY + 0.022 * S]
  ], 18));
  animGroup.add(makeMesh('float_shoulder_collar', shoulderCollarGeo, matBrass));
  shoulderCollarGeo.dispose();

  const antGeo = makeLatheProfile([
    [0, L.antBaseY],
    [L.rAntBase, L.antBaseY],
    [L.rAntBase * 0.84, L.antBaseY + L.antH * 0.45],
    [L.rAntTip, L.glowBaseY + 0.006 * S],
    [0, L.glowBaseY + 0.006 * S]
  ], 16);
  animGroup.add(markNamedPart(makeMesh('float_antenna_shaft', antGeo, matStripeA)));
  antGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const u0 = 0.18 + i * 0.25;
    const u1 = u0 + 0.12;
    const y0 = L.antBaseY + L.antH * u0;
    const y1 = L.antBaseY + L.antH * u1;
    const r0 = L.rAntBase + (L.rAntTip - L.rAntBase) * u0 + 0.0045 * S;
    const r1 = L.rAntBase + (L.rAntTip - L.rAntBase) * u1 + 0.0045 * S;
    const stripeMat = i % 2 === 0 ? matStripeB : matDome;
    const stripeGeo = makeLatheProfile([
      [0, y0], [r0, y0], [r1, y1], [0, y1]
    ], 16);
    animGroup.add(makeMesh(`float_antenna_stripe_${i + 1}`, stripeGeo, stripeMat));
    stripeGeo.dispose();
  }

  // ---- Energy Core: Night-Fishing Glowstick Tip (Localized <= 10% Emissive) ----
  const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_core', animGroup, [0, L.glowBaseY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.75 }
  }));

  const glowHousingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.006 * S],
    [L.rGlow * 1.18, -0.006 * S],
    [L.rGlow * 1.22, 0.014 * S],
    [L.rGlow * 0.96, 0.018 * S],
    [0, 0.018 * S]
  ], 16));
  beaconPivot.add(makeMesh('float_glow_housing', glowHousingGeo, matBrass));
  glowHousingGeo.dispose();

  const glowCoreGeo = makeLatheProfile([
    [0, 0.012 * S],
    [L.rGlow * 0.72, 0.012 * S],
    [L.rGlow * 0.72, L.glowH * 0.72],
    [L.rGlow * 0.42, L.glowH * 0.88],
    [0, L.glowH * 0.92]
  ], 14);
  beaconPivot.add(markNamedPart(makeMesh('float_glow_core', glowCoreGeo, matGlow, false)));
  glowCoreGeo.dispose();

  const glowGlassGeo = makeLatheProfile([
    [0, 0.014 * S],
    [L.rGlow * 1.02, 0.014 * S],
    [L.rGlow * 1.02, L.glowH * 0.68],
    [L.rGlow * 0.68, L.glowH * 0.94],
    [0, L.glowH]
  ], 16);
  beaconPivot.add(makeMesh('float_glow_glass', glowGlassGeo, matGlass, false));
  glowGlassGeo.dispose();

  // ---- Tertiary: 360° Rivets, Maker's Plaque + Decal, Back Line-Keeper Clip ----
  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rivet = makeMesh(`float_band_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.cos(a) * (eqBandR + 0.001 * S), L.equatorY, Math.sin(a) * (eqBandR + 0.001 * S));
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const plaqueW = 0.072 * S;
  const plaqueH = 0.040 * S;
  const plaqueD = 0.014 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.004 * S, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('float_badge_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.equatorY, eqBandR + plaqueD * 0.30);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_float_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COZY · 4G', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.18, transparent: false });
  mountSurfaceDecal('float_brand_decal', plaqueMesh, matBrandDecal, [plaqueW * 0.86, plaqueH * 0.80], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const backClipPts = [
    [0, L.equatorY + 0.012 * S, -(eqBandR - 0.004 * S)],
    [0, L.equatorY - 0.008 * S, -(eqBandR + 0.018 * S)],
    [0, L.equatorY - 0.056 * S, -(evalBodyR(L.equatorY - 0.056 * S) + 0.016 * S)],
    [0, L.equatorY - 0.088 * S, -(evalBodyR(L.equatorY - 0.088 * S) - 0.006 * S)]
  ];
  const backClipGeo = makeTaperedTube(backClipPts, 0.0065 * S, 12, 6, { profile: 'strap' });
  animGroup.add(makeMesh('float_back_clip', backClipGeo, matBrass));
  backClipGeo.dispose();

  // ---- Structure Knob: Fishing Line Rig, Eyelets, Swivel, Split-Shots & Coiled Base ----
  if (hasLineRig) {
    const topEyeGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 8, 14);
    const topEye = makeMesh('float_top_eyelet', topEyeGeo, matBrass);
    topEye.position.set(L.rAntBase * 1.48, L.domeTopY + 0.008 * S, 0);
    animGroup.add(topEye);
    topEyeGeo.dispose();

    const botEyeGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 14);
    const botEye = makeMesh('float_bot_eyelet', botEyeGeo, matBrass);
    botEye.position.set(L.rKeelBase * 0.96, L.keelWeightH * 0.42, 0);
    animGroup.add(botEye);
    botEyeGeo.dispose();

    const linePts = [
      [L.rAntBase * 1.62, L.domeTopY + 0.008 * S, 0],
      [L.rBelly * 0.85 + 0.018 * S, L.equatorY + L.domeH * 0.48, 0.022 * S],
      [L.rBelly + 0.028 * S, L.equatorY, 0.032 * S],
      [L.rBelly * 0.88 + 0.022 * S, L.bellyBotY + L.bellyH * 0.35, 0.024 * S],
      [L.rKeelBase * 1.15, L.keelWeightH * 0.48, 0.012 * S],
      [L.rCoil * 0.92, 0.024 * S, 0.048 * S]
    ];
    const lineGeo = makeTaperedTube(linePts, 0.0042 * S, 20, 6, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('float_leader_line', lineGeo, matLine)));
    lineGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
    const depthBead = makeMesh('float_depth_bead', beadGeo, matDome);
    depthBead.position.set(L.rBelly * 0.85 + 0.018 * S, L.equatorY + L.domeH * 0.48, 0.022 * S);
    animGroup.add(depthBead);
    beadGeo.dispose();

    const swivelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.018 * S], [0.009 * S, -0.014 * S], [0.011 * S, 0], [0.009 * S, 0.014 * S], [0, 0.018 * S]
    ], 12));
    const swivel = makeMesh('float_barrel_swivel', swivelGeo, matBrass);
    swivel.position.set(L.rBelly + 0.028 * S, L.equatorY, 0.032 * S);
    swivel.rotation.z = 0.14;
    animGroup.add(swivel);
    swivelGeo.dispose();

    const shotGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const [si, sx, sy, sz] of [
      [1, L.rBelly * 0.88 + 0.022 * S, L.bellyBotY + L.bellyH * 0.35, 0.024 * S],
      [2, L.rKeelBase * 1.15, L.keelWeightH * 0.48, 0.012 * S]
    ]) {
      const shot = makeMesh(`float_split_shot_${si}`, shotGeo, matBrass);
      shot.position.set(sx, sy, sz);
      animGroup.add(shot);
    }
    shotGeo.dispose();

    const coilPts = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      coilPts.push([Math.cos(a) * L.rCoil, 0.016 * S, Math.sin(a) * L.rCoil]);
    }
    const coilGeo = makeTaperedTube(coilPts, 0.015 * S, 24, 8, { closed: true, profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('float_line_coil_base', coilGeo, matLine)));
    coilGeo.dispose();

    const coilWrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.034 * S, 0.038 * S, 0.006 * S, 1, 2.4));
    for (const [wi, ang] of [[1, 0.65], [2, 3.79]]) {
      const wrap = makeMesh(`float_coil_clasp_${wi}`, coilWrapGeo, matBrass);
      wrap.position.set(Math.cos(ang) * L.rCoil, 0.017 * S, Math.sin(ang) * L.rCoil);
      wrap.rotation.y = -ang;
      animGroup.add(wrap);
    }
    coilWrapGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.glowTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.keelWeightH * 0.5, L.rKeelBase + 0.012 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_line_float_main',
    type: 'capsule',
    axis: 'y',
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