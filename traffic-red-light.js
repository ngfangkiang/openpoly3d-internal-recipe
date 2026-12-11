// Asset: traffic_red_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Stylized urban traffic red light signal post with 3-aspect lens stack, visors,
// control cabinet, optional pedestrian crosswalk box, and cantilevered street sign arm.

export const meta = {
  id: 'traffic_red_light',
  name: 'Stylized Traffic Red Light',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'urban_signage', 'customizable_colorway'],
  sceneTags: ['traffic', 'red_light', 'signal', 'lamp', 'street', 'urban', 'crosswalk', 'signage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Pole finial top for mounting cameras, sensors, or rooftop birds',
    slot_1: 'Active red signal lens center for attaching light-cone or glow VFX',
    slot_2: 'Lower mast clamp point for mounting auxiliary signage or street props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'municipal_yellow',
      options: ['municipal_yellow', 'metro_charcoal', 'vintage_green']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.10,
      min: 2.40,
      max: 4.00,
      step: 0.10
    },
    hasPedestrianBox: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCantileverArm: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Municipal Red Signal',
      values: { colorway: 'municipal_yellow', accentColor: '', poleHeight: 3.10, hasPedestrianBox: true, hasCantileverArm: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Side-Street Post',
      values: { colorway: 'metro_charcoal', accentColor: '', poleHeight: 2.40, hasPedestrianBox: false, hasCantileverArm: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Boulevard Signal',
      values: { colorway: 'municipal_yellow', accentColor: '', poleHeight: 3.90, hasPedestrianBox: true, hasCantileverArm: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Nighttime Red Stop',
      values: { colorway: 'metro_charcoal', accentColor: '#FF2A3C', poleHeight: 3.20, hasPedestrianBox: true, hasCantileverArm: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Vintage Crosswalk Post',
      values: { colorway: 'vintage_green', accentColor: '#FF453A', poleHeight: 2.80, hasPedestrianBox: true, hasCantileverArm: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'urban_street_lamp',
    'crosswalk_warning_sign',
    'sidewalk_bollard_post',
    'street_utility_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['municipal_yellow', 'metro_charcoal', 'vintage_green'], 'municipal_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.40, 4.00, 3.10);
  const hasPedestrianBox = options.hasPedestrianBox !== undefined ? Boolean(options.hasPedestrianBox) : true;
  const hasCantileverArm = options.hasCantileverArm !== undefined ? Boolean(options.hasCantileverArm) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, hasPedestrianBox, hasCantileverArm, nightMode, scale: scaleVal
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
    municipal_yellow: {
      housing: '#E5A823',
      pole: '#4A525D',
      trim: '#2D333C',
      brass: '#D4A24C',
      plinth: '#7C848F',
      signBg: '#236B46',
      redGlow: '#FF2A3C'
    },
    metro_charcoal: {
      housing: '#3B424D',
      pole: '#565F6C',
      trim: '#252A32',
      brass: '#C99B48',
      plinth: '#737B86',
      signBg: '#1F4F8A',
      redGlow: '#FF263B'
    },
    vintage_green: {
      housing: '#2E664A',
      pole: '#2B4B3C',
      trim: '#1F2A26',
      brass: '#D9A74A',
      plinth: '#828783',
      signBg: '#284C3B',
      redGlow: '#FF3642'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.municipal_yellow;
  const redHex = resolveHex(accentColor, pal.redGlow);

  const S = scaleVal;
  const smooth = roleProfile.smoothness || 2.45;
  const poleH = poleHeight * S;
  const plinthH = 0.18 * S;
  const pedestalH = 0.42 * S;
  const rPlinth = 0.24 * S;
  const rPedBot = 0.16 * S;
  const rPedTop = 0.088 * S;
  const rPoleBot = 0.068 * S;
  const rPoleTop = 0.054 * S;

  const headW = 0.34 * S;
  const headH = 0.92 * S;
  const headD = 0.28 * S;
  const headCenterY = poleH - headH * 0.52;
  const headCenterZ = rPoleTop + headD * 0.5 + 0.065 * S;
  const rLens = 0.105 * S;
  const lensStepY = 0.275 * S;
  const rVisor = rLens + 0.018 * S;
  const visorLen = 0.155 * S;

  const cabW = 0.24 * S;
  const cabH = 0.42 * S;
  const cabD = 0.18 * S;
  const cabY = plinthH + pedestalH + 0.46 * S;
  const cabX = -(rPoleBot + cabW * 0.5 + 0.032 * S);

  const pedW = 0.28 * S;
  const pedH = 0.30 * S;
  const pedD = 0.18 * S;
  const pedY = poleH * 0.62;
  const pedX = rPoleTop + pedW * 0.5 + 0.055 * S;

  const btnY = Math.min(1.18 * S, poleH * 0.46);
  const armY = poleH - 0.18 * S;
  const armLen = 0.92 * S;
  const signW = 0.58 * S;
  const signH = 0.18 * S;
  const signD = 0.034 * S;
  const rBeacon = 0.048 * S;
  const rBolt = 0.016 * S;
  const rButton = 0.024 * S;

  const L = strictLayout({
    S, smooth, poleH, plinthH, pedestalH, rPlinth, rPedBot, rPedTop, rPoleBot, rPoleTop,
    headW, headH, headD, headCenterY, headCenterZ, rLens, lensStepY, rVisor, visorLen,
    cabW, cabH, cabD, cabY, cabX, pedW, pedH, pedD, pedY, pedX,
    btnY, armY, armLen, signW, signH, signD, rBeacon, rBolt, rButton
  });

  const matPlinth = makeMat('mat_signal_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matPole = makeMat('mat_signal_pole', 'metal_hardware', {
    color: pal.pole, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matHousing = makeMat('mat_signal_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.42, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_signal_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.18
  });
  const matBrass = makeMat('mat_signal_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRedGlow = makeMat('mat_signal_red', 'emissive_core', {
    color: redHex, roughness: 0.12, metalness: 0.10,
    emissive: redHex, emissiveIntensity: nightMode ? 1.85 : 0.65,
    dayEmissive: redHex, dayEmissiveIntensity: 0.65,
    nightEmissive: redHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matAmberOff = makeMat('mat_signal_amber_off', 'glass_clear', {
    color: '#6E4814', roughness: 0.14, metalness: 0.14,
    emissive: '#3D2406', emissiveIntensity: 0.06
  });
  const matGreenOff = makeMat('mat_signal_green_off', 'glass_clear', {
    color: '#174A34', roughness: 0.14, metalness: 0.14,
    emissive: '#082418', emissiveIntensity: 0.05
  });
  const matLensGlass = makeMat('mat_signal_lens_glass', 'glass_clear', {
    color: '#FFE4E8', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });

  const matPedStopDecal = makeCanvasDecal('mat_ped_stop_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#14171C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = redHex;
    ctx2d.beginPath();
    ctx2d.roundRect(w * 0.36, h * 0.44, w * 0.28, h * 0.32, 18);
    ctx2d.fill();
    for (const [fx, fy, fh] of [[0.35, 0.22, 0.26], [0.43, 0.16, 0.32], [0.51, 0.18, 0.30], [0.59, 0.24, 0.24]]) {
      ctx2d.beginPath();
      ctx2d.roundRect(w * fx, h * fy, w * 0.065, h * fh, 10);
      ctx2d.fill();
    }
    ctx2d.beginPath();
    ctx2d.roundRect(w * 0.25, h * 0.48, w * 0.13, h * 0.10, 10);
    ctx2d.fill();
  }, {
    width: 256, height: 256, roughness: 0.22, metalness: 0.05, transparent: false,
    dayEmissive: redHex, dayEmissiveIntensity: 0.45,
    nightEmissive: redHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matCabinetDecal = makeCanvasDecal('mat_cabinet_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6B83A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E2229';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1E2229';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SIGNAL CTRL', w * 0.5, h * 0.36, w - 28);
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('240V AC', w * 0.5, h * 0.70, w - 28);
  }, { width: 256, height: 128, roughness: 0.46, metalness: 0.08 });

  const matStreetSignDecal = makeCanvasDecal('mat_street_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2F5F8';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAIN ST', w * 0.5, h * 0.52, w - 44);
  }, { width: 512, height: 160, roughness: 0.36, metalness: 0.06, transparent: false });

  const matPushPlaqueDecal = makeCanvasDecal('mat_push_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2F4F7';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#252B33';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#C92A37';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WAIT', w * 0.5, h * 0.34, w - 28);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('PUSH BUTTON', w * 0.5, h * 0.70, w - 28);
  }, { width: 256, height: 160, roughness: 0.40, metalness: 0.05 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.municipal_yellow;
    const rGlow = rHex(applied.accentColor, p.redGlow);
    if (matByName.mat_signal_housing) matByName.mat_signal_housing.color.set(p.housing);
    if (matByName.mat_signal_pole) matByName.mat_signal_pole.color.set(p.pole);
    if (matByName.mat_signal_trim) matByName.mat_signal_trim.color.set(p.trim);
    if (matByName.mat_signal_brass) matByName.mat_signal_brass.color.set(p.brass);
    if (matByName.mat_signal_plinth) matByName.mat_signal_plinth.color.set(p.plinth);
    if (matByName.mat_signal_red) {
      matByName.mat_signal_red.color.set(rGlow);
      setDayEmissive(matByName.mat_signal_red, rGlow, 0.65);
      setNightEmissive(matByName.mat_signal_red, rGlow, 1.85);
    }
    if (matByName.mat_ped_stop_decal) {
      setDayEmissive(matByName.mat_ped_stop_decal, rGlow, 0.45);
      setNightEmissive(matByName.mat_ped_stop_decal, rGlow, 1.35);
    }
  });

  // 1. Grounded Plinth, Anchor Bolts & Cast-Iron Pedestal
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPlinth, 0], [L.rPlinth, L.plinthH * 0.72],
    [L.rPlinth * 0.88, L.plinthH], [0, L.plinthH]
  ], 8));
  const plinthMesh = markNamedPart(makeMesh('signal_plinth', plinthGeo, matPlinth));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const pedStartY = L.plinthH - 0.015 * S;
  const pedTopY = L.plinthH + L.pedestalH;
  const pedestalGeo = makeLatheProfile([
    [0, pedStartY],
    [L.rPedBot * 1.12, pedStartY],
    [L.rPedBot * 1.12, pedStartY + 0.045 * S],
    [L.rPedBot * 0.96, pedStartY + 0.08 * S],
    [L.rPedTop * 1.18, pedTopY - 0.07 * S],
    [L.rPedTop * 1.30, pedTopY - 0.03 * S],
    [L.rPedTop * 1.05, pedTopY],
    [0, pedTopY]
  ], 14);
  const pedestalMesh = markNamedPart(makeMesh('signal_pedestal', pedestalGeo, matPole));
  animGroup.add(pedestalMesh);
  pedestalGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, 0], [L.rBolt, 0], [L.rBolt, 0.028 * S], [L.rBolt * 0.72, 0.038 * S], [0, 0.038 * S]
  ], 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i + 0.5) * Math.PI * 0.5;
    const bx = Math.cos(ang) * (L.rPedBot * 1.02);
    const bz = Math.sin(ang) * (L.rPedBot * 1.02);
    const bolt = makeMesh(`signal_anchor_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(bx, L.plinthH + 0.015 * S, bz);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Tapered Mast Pole, Decorative Collars & Top Beacon Finial
  const poleGeo = makeLatheProfile([
    [0, pedTopY - 0.03 * S],
    [L.rPoleBot, pedTopY - 0.03 * S],
    [L.rPoleTop, L.poleH],
    [0, L.poleH]
  ], 14);
  const poleMesh = markNamedPart(makeMesh('signal_mast_pole', poleGeo, matPole));
  animGroup.add(poleMesh);
  poleGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.025 * S], [L.rPoleBot * 1.24, -0.025 * S], [L.rPoleBot * 1.32, 0],
    [L.rPoleBot * 1.24, 0.025 * S], [0, 0.025 * S]
  ], 14);
  for (const [cIdx, cy] of [[1, L.poleH * 0.38], [2, L.headCenterY - L.headH * 0.34], [3, L.headCenterY + L.headH * 0.34]]) {
    const collar = makeMesh(`signal_mast_collar_${cIdx}`, collarGeo, matTrim);
    collar.position.set(0, cy, 0);
    animGroup.add(collar);
  }
  collarGeo.dispose();

  const finialBaseGeo = makeLatheProfile([
    [0, L.poleH - 0.02 * S],
    [L.rPoleTop * 1.35, L.poleH - 0.02 * S],
    [L.rPoleTop * 1.42, L.poleH + 0.035 * S],
    [L.rBeacon * 1.15, L.poleH + 0.065 * S],
    [0, L.poleH + 0.065 * S]
  ], 14);
  const finialBase = markNamedPart(makeMesh('signal_finial_cap', finialBaseGeo, matTrim));
  animGroup.add(finialBase);
  finialBaseGeo.dispose();

  const beaconGeo = makeLatheProfile([
    [0, 0], [L.rBeacon, 0], [L.rBeacon * 0.96, 0.042 * S],
    [L.rBeacon * 0.62, 0.072 * S], [0, 0.082 * S]
  ], 12);
  const beaconCore = markNamedPart(makeMesh('signal_top_beacon', beaconGeo, matRedGlow, false));
  beaconCore.position.set(0, L.poleH + 0.055 * S, 0);
  animGroup.add(beaconCore);
  beaconGeo.dispose();

  // 3. Hero 3-Aspect Signal Head (Primary Body, Front Bezel, Back Inspection Plate, Rain Cap)
  const headBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.036 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.98
  }));
  const headBody = markNamedPart(makeMesh('signal_head_body', headBodyGeo, matHousing));
  headBody.position.set(0, L.headCenterY, L.headCenterZ);
  animGroup.add(headBody);
  headBodyGeo.dispose();

  const bezelD = 0.036 * S;
  const frontBezelGeo = makeRecessedPanel(
    L.headW - 0.024 * S, L.headH - 0.028 * S, bezelD,
    0.028 * S, 0.020 * S, 0.008 * S, { face: '+z' }
  );
  const frontBezel = markNamedPart(makeMesh('signal_front_bezel', frontBezelGeo, matTrim));
  frontBezel.position.set(0, L.headCenterY, L.headCenterZ + L.headD * 0.5 + bezelD * 0.5 - 0.008 * S);
  animGroup.add(frontBezel);
  frontBezelGeo.dispose();

  const rainCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW + 0.036 * S, 0.042 * S, L.headD + 0.048 * S, 0.014 * S, {
    segments: 2, smoothness: 2.6, taper: 0.94
  }));
  const rainCap = markNamedPart(makeMesh('signal_rain_cap', rainCapGeo, matTrim));
  rainCap.position.set(0, L.headCenterY + L.headH * 0.5 + 0.012 * S, L.headCenterZ + 0.010 * S);
  animGroup.add(rainCap);
  rainCapGeo.dispose();

  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.72, L.headH * 0.78, 0.028 * S, 0.010 * S, 1, 2.8));
  const backPlate = markNamedPart(makeMesh('signal_back_access_plate', backPlateGeo, matTrim));
  backPlate.position.set(0, L.headCenterY, L.headCenterZ - L.headD * 0.5 - 0.006 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rv = makeMesh(`signal_back_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * L.headW * 0.28, L.headCenterY + sy * L.headH * 0.31, L.headCenterZ - L.headD * 0.5 - 0.018 * S);
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // Twin Mast-to-Head Structural Brackets & Rear Conduit Loop
  const mountTopY = L.headCenterY + L.headH * 0.34;
  const mountBotY = L.headCenterY - L.headH * 0.34;
  const headBackZ = L.headCenterZ - L.headD * 0.5;
  markNamedPart(makeStrutBetween('signal_mount_bracket_top', [0, mountTopY, 0], [0, mountTopY, headBackZ + 0.02 * S], 0.024 * S, matPole, { embed: 0.022 * S, parent: animGroup }));
  markNamedPart(makeStrutBetween('signal_mount_bracket_bot', [0, mountBotY, 0], [0, mountBotY, headBackZ + 0.02 * S], 0.024 * S, matPole, { embed: 0.022 * S, parent: animGroup }));

  const conduitGeo = makeTaperedTube([
    [0.032 * S, L.headCenterY - 0.04 * S, headBackZ + 0.015 * S],
    [0.056 * S, L.headCenterY - 0.08 * S, headBackZ - 0.048 * S],
    [0.042 * S, L.headCenterY - 0.16 * S, 0.012 * S],
    [0, L.headCenterY - 0.18 * S, 0]
  ], 0.014 * S, 10, 8);
  const conduitMesh = makeMesh('signal_rear_conduit', conduitGeo, matTrim);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 4. Three Signal Lenses (Hero Red on Top, Amber Mid, Green Bot) + Curved Sun Visor Hoods
  const lensFrontZ = L.headCenterZ + L.headD * 0.5 + 0.008 * S;
  const lensCoreGeo = makeLatheProfile([
    [0, 0], [L.rLens, 0], [L.rLens * 0.96, 0.018 * S],
    [L.rLens * 0.68, 0.036 * S], [0, 0.044 * S]
  ], 16);
  lensCoreGeo.rotateX(Math.PI * 0.5);

  const lensRingGeo = new THREE.TorusGeometry(L.rLens + 0.008 * S, 0.013 * S, 8, 18);

  const visorArcPts = [];
  const arcSegs = 10;
  for (let i = 0; i <= arcSegs; i++) {
    const a = -0.06 * Math.PI + (i / arcSegs) * (1.12 * Math.PI);
    visorArcPts.push([Math.cos(a) * L.rVisor, Math.sin(a) * L.rVisor, 0]);
  }
  const visorGeo = makeTaperedTube(visorArcPts, 0.014 * S, 12, 8, {
    profile: 'strap', aspect: 5.2, normalHint: [0, 0, 1]
  });

  const aspectDefs = [
    { key: 'red', dy: L.lensStepY, mat: matRedGlow, isHero: true },
    { key: 'amber', dy: 0, mat: matAmberOff, isHero: false },
    { key: 'green', dy: -L.lensStepY, mat: matGreenOff, isHero: false }
  ];

  for (const asp of aspectDefs) {
    const ly = L.headCenterY + asp.dy;
    const lensMesh = markNamedPart(makeMesh(`signal_lens_${asp.key}`, lensCoreGeo, asp.mat, !asp.isHero));
    lensMesh.position.set(0, ly, lensFrontZ);
    animGroup.add(lensMesh);

    const ringMesh = makeMesh(`signal_bezel_${asp.key}`, lensRingGeo, matTrim);
    ringMesh.position.set(0, ly, lensFrontZ + 0.008 * S);
    animGroup.add(ringMesh);

    const visorMesh = markNamedPart(makeMesh(`signal_visor_${asp.key}`, visorGeo, matTrim));
    visorMesh.position.set(0, ly, lensFrontZ + L.visorLen * 0.42);
    visorMesh.rotation.x = 0.06;
    animGroup.add(visorMesh);

    if (asp.isHero) {
      const glassCover = makeMesh('signal_red_glass_dome', lensCoreGeo, matLensGlass, false);
      glassCover.position.set(0, ly, lensFrontZ + 0.012 * S);
      glassCover.scale.set(1.03, 1.03, 1.05);
      animGroup.add(glassCover);
    }
  }
  lensCoreGeo.dispose();
  lensRingGeo.dispose();
  visorGeo.dispose();

  // 5. Asymmetric Side Electrical Control Cabinet (-X side)
  const cabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.022 * S, {
    segments: 2, smoothness: L.smooth
  }));
  const cabMesh = markNamedPart(makeMesh('signal_control_cabinet', cabGeo, matPole));
  cabMesh.position.set(L.cabX, L.cabY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  markNamedPart(makeStrutBetween('cabinet_mount_top', [0, L.cabY + L.cabH * 0.30, 0], [L.cabX + L.cabW * 0.42, L.cabY + L.cabH * 0.30, 0], 0.018 * S, matTrim, { embed: 0.018 * S, parent: animGroup }));
  markNamedPart(makeStrutBetween('cabinet_mount_bot', [0, L.cabY - L.cabH * 0.30, 0], [L.cabX + L.cabW * 0.42, L.cabY - L.cabH * 0.30, 0], 0.018 * S, matTrim, { embed: 0.018 * S, parent: animGroup }));

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.068 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const cabLatch = makeMesh('cabinet_door_latch', latchGeo, matBrass);
  cabLatch.position.set(L.cabX - L.cabW * 0.32, L.cabY, L.cabD * 0.5 + 0.008 * S);
  animGroup.add(cabLatch);
  latchGeo.dispose();

  mountSurfaceDecal('cabinet_hazard_stencil', cabMesh, matCabinetDecal, [L.cabW * 0.72, L.cabW * 0.36], {
    face: '+z', offsetUV: [0.012 * S, 0.08 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 6. Optional Pedestrian Crosswalk Signal Box & Push-Button Call Box
  if (hasPedestrianBox) {
    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.024 * S, {
      segments: 2, smoothness: L.smooth
    }));
    const pedBox = markNamedPart(makeMesh('pedestrian_signal_box', pedGeo, matHousing));
    pedBox.position.set(L.pedX, L.pedY, 0.02 * S);
    animGroup.add(pedBox);
    pedGeo.dispose();

    const pedBezelGeo = makeRecessedPanel(
      L.pedW - 0.032 * S, L.pedH - 0.032 * S, 0.026 * S,
      0.024 * S, 0.014 * S, 0.006 * S, { face: '+z' }
    );
    const pedBezel = makeMesh('pedestrian_signal_bezel', pedBezelGeo, matTrim);
    pedBezel.position.set(L.pedX, L.pedY, 0.02 * S + L.pedD * 0.5 + 0.006 * S);
    animGroup.add(pedBezel);
    pedBezelGeo.dispose();

    mountSurfaceDecal('pedestrian_stop_icon', pedBox, matPedStopDecal, [L.pedW * 0.66, L.pedH * 0.66], {
      face: '+z', surfaceOffset: 0.012 * S, parent: animGroup
    });

    const pedHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW - 0.02 * S, 0.018 * S, 0.095 * S, 0.006 * S, 1, 2.8));
    const pedHood = makeMesh('pedestrian_signal_hood', pedHoodGeo, matTrim);
    pedHood.position.set(L.pedX, L.pedY + L.pedH * 0.44, 0.02 * S + L.pedD * 0.5 + 0.044 * S);
    animGroup.add(pedHood);
    pedHoodGeo.dispose();

    makeStrutBetween('pedestrian_mount_top', [0, L.pedY + L.pedH * 0.25, 0], [L.pedX - L.pedW * 0.42, L.pedY + L.pedH * 0.25, 0.02 * S], 0.016 * S, matPole, { embed: 0.018 * S, parent: animGroup });
    makeStrutBetween('pedestrian_mount_bot', [0, L.pedY - L.pedH * 0.25, 0], [L.pedX - L.pedW * 0.42, L.pedY - L.pedH * 0.25, 0.02 * S], 0.016 * S, matPole, { embed: 0.018 * S, parent: animGroup });

    const btnBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.20 * S, 0.075 * S, 0.014 * S, 1, 2.6));
    const btnBox = markNamedPart(makeMesh('pedestrian_button_box', btnBoxGeo, matHousing));
    btnBox.position.set(0, L.btnY, L.rPoleBot + 0.030 * S);
    animGroup.add(btnBox);
    btnBoxGeo.dispose();

    const btnGeo = makeLatheProfile([
      [0, 0], [L.rButton, 0], [L.rButton * 0.92, 0.016 * S], [0, 0.022 * S]
    ], 12);
    btnGeo.rotateX(Math.PI * 0.5);
    const pushBtn = makeMesh('pedestrian_push_button', btnGeo, matBrass);
    pushBtn.position.set(0, L.btnY - 0.045 * S, L.rPoleBot + 0.064 * S);
    animGroup.add(pushBtn);
    btnGeo.dispose();

    mountSurfaceDecal('pedestrian_button_plaque', btnBox, matPushPlaqueDecal, [0.088 * S, 0.056 * S], {
      face: '+z', offsetUV: [0, 0.046 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 7. Optional Cantilever Street-Sign Arm & Suspended Sign Blade (+X side)
  let signBladeMesh = null;
  if (hasCantileverArm) {
    const armEndX = L.armLen;
    markNamedPart(makeStrutBetween('cantilever_main_arm', [0, L.armY, 0], [armEndX, L.armY, 0], [0.032 * S, 0.024 * S], matPole, { embed: 0.024 * S, parent: animGroup }));
    markNamedPart(makeStrutBetween('cantilever_truss_strut', [0, L.armY - 0.34 * S, 0], [armEndX * 0.52, L.armY, 0], 0.018 * S, matPole, { embed: 0.020 * S, parent: animGroup }));

    const armCapGeo = new THREE.SphereGeometry(0.028 * S, 10, 8);
    const armCap = makeMesh('cantilever_arm_endcap', armCapGeo, matTrim);
    armCap.position.set(armEndX, L.armY, 0);
    animGroup.add(armCap);
    armCapGeo.dispose();

    const signCenterX = armEndX - L.signW * 0.44;
    const signCenterY = L.armY - L.signH * 0.5 - 0.068 * S;
    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.010 * S, 1, 2.8));
    signBladeMesh = markNamedPart(makeMesh('cantilever_street_sign', signGeo, matTrim));
    signBladeMesh.position.set(signCenterX, signCenterY, 0);
    animGroup.add(signBladeMesh);
    signGeo.dispose();

    for (const [hIdx, hx] of [[1, signCenterX - L.signW * 0.32], [2, signCenterX + L.signW * 0.32]]) {
      makeStrutBetween(`street_sign_hanger_${hIdx}`, [hx, L.armY, 0], [hx, signCenterY + L.signH * 0.45, 0], 0.012 * S, matBrass, { embed: 0.016 * S, parent: animGroup });
    }

    mountSurfaceDecal('street_sign_front_decal', signBladeMesh, matStreetSignDecal, [L.signW * 0.92, L.signH * 0.84], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('street_sign_back_decal', signBladeMesh, matStreetSignDecal, [L.signW * 0.92, L.signH * 0.84], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.poleH + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.headCenterY + L.lensStepY, lensFrontZ + 0.055 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_2', animGroup, [0, L.poleH * 0.42, L.rPoleBot + 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider([plinthMesh, pedestalMesh, poleMesh], {
    name: 'col_signal_mast',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([headBody, frontBezel, rainCap], {
    name: 'col_signal_head',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (signBladeMesh) {
    addAutoCollider(signBladeMesh, {
      name: 'col_street_sign',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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