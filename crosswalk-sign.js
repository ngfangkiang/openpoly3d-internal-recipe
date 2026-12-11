// Asset: crosswalk_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Iconic stylized crosswalk sign with 3D bordered diamond plate, directional sub-plaque, solar LED beacon, and pedestrian push-button box.

export const meta = {
  id: 'crosswalk_sign',
  name: 'Crosswalk Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'street_signage', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['city', 'street', 'crosswalk', 'sign', 'traffic', 'pedestrian', 'beacon', 'urban'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of post finial or solar beacon housing for status markers or bird props',
    wall_mount: 'Front mid-post clamp zone for auxiliary street plaques or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'high_vis_yellow',
      options: ['high_vis_yellow', 'school_lime', 'civic_blue']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.85,
      min: 2.40,
      max: 3.60,
      step: 0.15
    },
    hasSolarBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCallButton: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'City Crosswalk Beacon',
      values: { colorway: 'high_vis_yellow', accentColor: '', postHeight: 2.85, hasSolarBeacon: true, hasCallButton: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Basic Street Sign',
      values: { colorway: 'high_vis_yellow', accentColor: '', postHeight: 2.40, hasSolarBeacon: false, hasCallButton: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall School Zone Crossing',
      values: { colorway: 'school_lime', accentColor: '', postHeight: 3.45, hasSolarBeacon: true, hasCallButton: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Flashing Crossing',
      values: { colorway: 'high_vis_yellow', accentColor: '#FF9E2C', postHeight: 3.00, hasSolarBeacon: true, hasCallButton: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Civic Pedestrian Post',
      values: { colorway: 'civic_blue', accentColor: '#00E5FF', postHeight: 2.70, hasSolarBeacon: false, hasCallButton: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'traffic_light_signal',
    'street_stop_sign',
    'sidewalk_bollard_post',
    'bus_stop_shelter_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['high_vis_yellow', 'school_lime', 'civic_blue'], 'high_vis_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.40, 3.60, 2.85);
  const hasSolarBeacon = options.hasSolarBeacon !== undefined ? Boolean(options.hasSolarBeacon) : true;
  const hasCallButton = options.hasCallButton !== undefined ? Boolean(options.hasCallButton) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasSolarBeacon, hasCallButton, nightMode, scale: scaleVal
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
    high_vis_yellow: {
      sign: '#F5B81D',
      ink: '#181C22',
      post: '#B8C4D0',
      trim: '#353C46',
      concrete: '#8A919B',
      bumper: '#E69F1A',
      beacon: '#FF9E2C',
      button: '#00E5FF'
    },
    school_lime: {
      sign: '#C9E62A',
      ink: '#161B18',
      post: '#9BA6B2',
      trim: '#2D343C',
      concrete: '#858D96',
      bumper: '#9EC41E',
      beacon: '#FF9E2C',
      button: '#FFCA3A'
    },
    civic_blue: {
      sign: '#246BCE',
      ink: '#F4F8FC',
      post: '#C2CCD6',
      trim: '#2F3A48',
      concrete: '#8D949E',
      bumper: '#246BCE',
      beacon: '#00E5FF',
      button: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.high_vis_yellow;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const buttonHex = resolveHex(accentColor, pal.button);

  const S = scaleVal;
  const postH = postHeight * S;
  const plinthW = 0.44 * S;
  const plinthH = 0.16 * S;
  const plinthCapH = 0.036 * S;
  const rFlange = 0.135 * S;
  const flangeH = 0.052 * S;
  const rPost = 0.048 * S;
  const signHalf = 0.39 * S;
  const signThick = 0.028 * S;
  const signZ = rPost + 0.036 * S;
  const signCenterY = postH - (hasSolarBeacon ? 0.54 : 0.46) * S;
  const subPlaqueW = 0.50 * S;
  const subPlaqueH = 0.22 * S;
  const subPlaqueD = 0.024 * S;
  const subPlaqueY = signCenterY - signHalf - 0.055 * S - subPlaqueH * 0.5;
  const callBoxY = Math.min(1.06 * S, subPlaqueY - subPlaqueH * 0.5 - 0.24 * S);
  const callBoxW = 0.155 * S;
  const callBoxH = 0.25 * S;
  const callBoxD = 0.105 * S;
  const beaconW = 0.44 * S;
  const beaconH = 0.21 * S;
  const beaconD = 0.16 * S;
  const beaconY = postH + beaconH * 0.5 + 0.025 * S;
  const rLens = 0.064 * S;
  const rButton = 0.034 * S;
  const sm = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, postH, plinthW, plinthH, plinthCapH, rFlange, flangeH, rPost,
    signHalf, signThick, signZ, signCenterY,
    subPlaqueW, subPlaqueH, subPlaqueD, subPlaqueY,
    callBoxY, callBoxW, callBoxH, callBoxD,
    beaconW, beaconH, beaconD, beaconY, rLens, rButton, sm
  });

  const matConcrete = makeMat('mat_sign_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matPost = makeMat('mat_sign_post', 'metal_hardware', {
    color: pal.post, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
  });
  const matTrim = makeMat('mat_sign_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.42, metalness: 0.38, hdrMetalness: 0.68
  });
  const matSignFace = makeMat('mat_sign_face', 'primary_surface', {
    color: pal.sign, roughness: 0.34, metalness: 0.08,
    emissive: pal.sign, emissiveIntensity: nightMode ? 0.12 : 0.0,
    dayEmissive: pal.sign, dayEmissiveIntensity: 0.0,
    nightEmissive: pal.sign, nightEmissiveIntensity: 0.12
  });
  const matBumper = makeMat('mat_sign_bumper', 'cloth_accent', {
    color: pal.bumper, roughness: 0.52, metalness: 0.04, microTexture: true, microKind: 'rubber'
  });
  const matBeaconLens = makeMat('mat_beacon_lens', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.24,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matButtonGlow = makeMat('mat_button_glow', 'emissive_core', {
    color: buttonHex, roughness: 0.16, metalness: 0.15,
    emissive: buttonHex, emissiveIntensity: nightMode ? 1.25 : 0.18,
    dayEmissive: buttonHex, dayEmissiveIntensity: 0.18,
    nightEmissive: buttonHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.high_vis_yellow;
    const bHex = rHex(applied.accentColor, p.beacon);
    const btnHex = rHex(applied.accentColor, p.button);
    if (matByName.mat_sign_concrete) matByName.mat_sign_concrete.color.set(p.concrete);
    if (matByName.mat_sign_post) matByName.mat_sign_post.color.set(p.post);
    if (matByName.mat_sign_trim) matByName.mat_sign_trim.color.set(p.trim);
    if (matByName.mat_sign_bumper) matByName.mat_sign_bumper.color.set(p.bumper);
    if (matByName.mat_sign_face) {
      matByName.mat_sign_face.color.set(p.sign);
      setDayEmissive(matByName.mat_sign_face, p.sign, 0.0);
      setNightEmissive(matByName.mat_sign_face, p.sign, 0.12);
    }
    if (matByName.mat_beacon_lens) {
      matByName.mat_beacon_lens.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_lens, bHex, 0.24);
      setNightEmissive(matByName.mat_beacon_lens, bHex, 1.55);
    }
    if (matByName.mat_button_glow) {
      matByName.mat_button_glow.color.set(btnHex);
      setDayEmissive(matByName.mat_button_glow, btnHex, 0.18);
      setNightEmissive(matByName.mat_button_glow, btnHex, 1.25);
    }
  });

  // --- 1. Concrete Plinth, Flange & Anchor Bolts ---
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.024 * S, {
    segments: 2, smoothness: L.sm, taper: 0.90
  }));
  const plinthMesh = markNamedPart(makeMesh('plinth_concrete', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.84, L.plinthCapH, L.plinthW * 0.84, 0.014 * S, {
    segments: 2, smoothness: L.sm
  }));
  const plinthCap = makeMesh('plinth_cap_rim', plinthCapGeo, matTrim);
  plinthCap.position.set(0, L.plinthH + L.plinthCapH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  const flangeTopY = L.plinthH + L.plinthCapH - 0.008 * S;
  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, L.flangeH * 0.45],
    [L.rFlange * 0.72, L.flangeH * 0.58],
    [L.rPost * 1.48, L.flangeH],
    [0, L.flangeH]
  ], 16));
  const flangeMesh = markNamedPart(makeMesh('base_flange', flangeGeo, matPost));
  flangeMesh.position.set(0, flangeTopY - 0.006 * S, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.020 * S, 0],
    [0.020 * S, 0.012 * S],
    [0.014 * S, 0.012 * S],
    [0.014 * S, 0.032 * S],
    [0, 0.032 * S]
  ], 6));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const bolt = makeMesh(`anchor_bolt_${i + 1}`, boltGeo, matTrim);
    bolt.position.set(Math.cos(ang) * L.rFlange * 0.78, flangeTopY + L.flangeH * 0.35, Math.sin(ang) * L.rFlange * 0.78);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // --- 2. Galvanized Post, Safety Bumper Sleeve & Mounting Channel ---
  const bumperGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.38, 0],
    [L.rPost * 1.42, 0.04 * S],
    [L.rPost * 1.36, 0.24 * S],
    [L.rPost * 1.42, 0.28 * S],
    [L.rPost * 1.36, 0.44 * S],
    [L.rPost * 1.18, 0.48 * S],
    [0, 0.48 * S]
  ], 16);
  const bumperMesh = markNamedPart(makeMesh('post_bumper_sleeve', bumperGeo, matBumper));
  bumperMesh.position.set(0, flangeTopY + L.flangeH - 0.014 * S, 0);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  const postStartY = flangeTopY + L.flangeH * 0.5;
  const postLen = L.postH - postStartY;
  const postGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.06, 0],
    [L.rPost, postLen * 0.15],
    [L.rPost * 0.96, postLen],
    [0, postLen]
  ], 16);
  const postMesh = markNamedPart(makeMesh('post_shaft', postGeo, matPost));
  postMesh.position.set(0, postStartY, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPost * 1.24, 0],
    [L.rPost * 1.28, 0.032 * S],
    [L.rPost * 1.24, 0.064 * S],
    [0, 0.064 * S]
  ], 16));
  const midCollar = makeMesh('post_mid_collar', collarGeo, matTrim);
  midCollar.position.set(0, L.postH * 0.52, 0);
  animGroup.add(midCollar);
  collarGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPost * 1.24, 0],
    [L.rPost * 1.26, 0.028 * S],
    [L.rPost * 0.96, 0.056 * S],
    [L.rPost * 0.45, 0.072 * S],
    [0, 0.076 * S]
  ], 16));
  const finialMesh = markNamedPart(makeMesh('post_top_finial', finialGeo, matTrim));
  finialMesh.position.set(0, L.postH - 0.012 * S, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const channelTopY = L.signCenterY + L.signHalf * 0.72;
  const channelBotY = L.subPlaqueY - L.subPlaqueH * 0.45;
  const channelH = channelTopY - channelBotY;
  const channelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, channelH, 0.032 * S, 0.008 * S, 1, 2.8));
  const channelMesh = makeMesh('post_mount_channel', channelGeo, matTrim);
  channelMesh.position.set(0, (channelTopY + channelBotY) * 0.5, L.rPost + 0.004 * S);
  animGroup.add(channelMesh);
  channelGeo.dispose();

  // --- 3. Hero Diamond Crosswalk Sign Plate, 3D Border & Rear Hardware ---
  const diamondOuter = [
    [0, L.signHalf],
    [L.signHalf, 0],
    [0, -L.signHalf],
    [-L.signHalf, 0]
  ];
  const signPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(diamondOuter, L.signThick, 0.009 * S, {
    axis: 'z', cornerRadius: 0.045 * S, bevelSegments: 2
  }));
  const signPlate = markNamedPart(makeMesh('sign_plate_main', signPlateGeo, matSignFace));
  signPlate.position.set(0, L.signCenterY, L.signZ);
  animGroup.add(signPlate);
  signPlateGeo.dispose();

  const bOut = L.signHalf - 0.022 * S;
  const bIn = L.signHalf - 0.054 * S;
  const borderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, bOut], [bOut, 0], [0, -bOut], [-bOut, 0]],
    0.010 * S, 0.003 * S,
    {
      axis: 'z',
      cornerRadius: 0.032 * S,
      bevelSegments: 1,
      holes: [[[0, bIn], [-bIn, 0], [0, -bIn], [bIn, 0]]]
    }
  ));
  const signBorder = markNamedPart(makeMesh('sign_border_frame', borderGeo, matTrim));
  signBorder.position.set(0, L.signCenterY, L.signZ + L.signThick * 0.5 + 0.003 * S);
  animGroup.add(signBorder);
  borderGeo.dispose();

  const matPedDecal = makeCanvasDecal('mat_crosswalk_icon_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.ink;
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';

    // Head
    ctx2d.beginPath();
    ctx2d.arc(w * 0.52, h * 0.21, w * 0.075, 0, Math.PI * 2);
    ctx2d.fill();

    // Torso
    ctx2d.lineWidth = w * 0.095;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.50, h * 0.32);
    ctx2d.lineTo(w * 0.45, h * 0.54);
    ctx2d.stroke();

    // Arms
    ctx2d.lineWidth = w * 0.062;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.49, h * 0.35);
    ctx2d.lineTo(w * 0.66, h * 0.44);
    ctx2d.lineTo(w * 0.72, h * 0.52);
    ctx2d.moveTo(w * 0.48, h * 0.35);
    ctx2d.lineTo(w * 0.33, h * 0.45);
    ctx2d.lineTo(w * 0.27, h * 0.56);
    ctx2d.stroke();

    // Striding legs
    ctx2d.lineWidth = w * 0.074;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.45, h * 0.54);
    ctx2d.lineTo(w * 0.59, h * 0.67);
    ctx2d.lineTo(w * 0.67, h * 0.81);
    ctx2d.moveTo(w * 0.45, h * 0.54);
    ctx2d.lineTo(w * 0.38, h * 0.69);
    ctx2d.lineTo(w * 0.28, h * 0.81);
    ctx2d.stroke();

    // Crosswalk zebra dashes along bottom
    ctx2d.fillStyle = pal.ink;
    const stripeY = h * 0.86;
    const stripeH = h * 0.055;
    for (let i = 0; i < 4; i++) {
      ctx2d.fillRect(w * (0.14 + i * 0.20), stripeY, w * 0.12, stripeH);
    }
  }, { width: 512, height: 512, roughness: 0.32, metalness: 0.05, alphaTest: 0.35 });

  mountSurfaceDecal('sign_front_decal', signPlate, matPedDecal, [L.signHalf * 0.88, L.signHalf * 0.88], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackTag = makeCanvasDecal('mat_sign_back_tag', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8EDF2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A424D';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DOT-CW-04', w * 0.5, h * 0.42, w - 36);
    for (let i = 0; i < 12; i++) {
      ctx2d.fillRect(28 + i * 17, h * 0.56, (i % 3 === 0 ? 10 : 5), h * 0.26);
    }
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.05 });

  mountSurfaceDecal('sign_back_tag_decal', signPlate, matBackTag, [0.16 * S, 0.08 * S], {
    face: '-z',
    offsetUV: [0.10 * S, -0.04 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const backBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signHalf * 0.92, 0.036 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.55, 0.044 * S, L.rPost * 2.55, 0.012 * S, 1, 2.6));
  const frontBoltGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.018 * S, 6);
  frontBoltGeo.rotateX(Math.PI / 2);

  for (const [idx, yOff] of [[1, 0.16 * S], [2, -0.16 * S]]) {
    const tag = idx === 1 ? 'top' : 'bot';
    const bar = makeMesh(`sign_back_frame_${tag}`, backBarGeo, matPost);
    bar.position.set(0, L.signCenterY + yOff, L.signZ - L.signThick * 0.5 - 0.006 * S);
    animGroup.add(bar);

    const clampMesh = makeMesh(`sign_u_clamp_${tag}`, clampGeo, matTrim);
    clampMesh.position.set(0, L.signCenterY + yOff, 0);
    animGroup.add(clampMesh);

    const fBolt = makeMesh(`sign_bolt_${tag}`, frontBoltGeo, matPost);
    fBolt.position.set(0, L.signCenterY + yOff, L.signZ + L.signThick * 0.5 + 0.004 * S);
    animGroup.add(fBolt);
  }
  backBarGeo.dispose();
  clampGeo.dispose();

  // --- 4. Secondary Directional Arrow Sub-Plaque ---
  const subPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.subPlaqueW, L.subPlaqueH, L.subPlaqueD, 0.018 * S, {
    segments: 2, smoothness: L.sm
  }));
  const subPlaque = markNamedPart(makeMesh('sub_plaque_plate', subPlateGeo, matSignFace));
  subPlaque.position.set(0, L.subPlaqueY, L.signZ);
  animGroup.add(subPlaque);
  subPlateGeo.dispose();

  const subClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.45, 0.042 * S, L.rPost * 2.45, 0.011 * S, 1, 2.6));
  const subClamp = makeMesh('sub_plaque_clamp', subClampGeo, matTrim);
  subClamp.position.set(0, L.subPlaqueY, 0);
  animGroup.add(subClamp);
  subClampGeo.dispose();

  const subBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.subPlaqueW * 0.72, 0.032 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const subBar = makeMesh('sub_plaque_back_bar', subBarGeo, matPost);
  subBar.position.set(0, L.subPlaqueY, L.signZ - L.subPlaqueD * 0.5 - 0.006 * S);
  animGroup.add(subBar);
  subBarGeo.dispose();

  const matSubDecal = makeCanvasDecal('mat_sub_plaque_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);

    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CROSSWALK', w * 0.5, h * 0.42, w - 72);

    // Bold downward-right arrow
    ctx2d.lineWidth = 18;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.34, h * 0.62);
    ctx2d.lineTo(w * 0.62, h * 0.76);
    ctx2d.moveTo(w * 0.50, h * 0.80);
    ctx2d.lineTo(w * 0.64, h * 0.77);
    ctx2d.lineTo(w * 0.59, h * 0.62);
    ctx2d.stroke();
  }, { width: 512, height: 256, roughness: 0.34, metalness: 0.05, alphaTest: 0.35 });

  mountSurfaceDecal('sub_plaque_decal', subPlaque, matSubDecal, [L.subPlaqueW * 0.90, L.subPlaqueH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- 5. Overhead Solar Flashing Beacon Unit (Structure Knob) ---
  let topSocketY = L.postH + 0.068 * S;
  if (hasSolarBeacon) {
    const beaconMountGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rPost * 1.42, 0],
      [L.rPost * 1.38, 0.055 * S],
      [0, 0.055 * S]
    ], 14));
    const beaconMount = makeMesh('beacon_mount_collar', beaconMountGeo, matTrim);
    beaconMount.position.set(0, L.postH - 0.015 * S, 0);
    animGroup.add(beaconMount);
    beaconMountGeo.dispose();

    const beaconBodyGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      L.beaconW, L.beaconH, L.beaconD, 0.024 * S, 0.030 * S, 0.012 * S, { upAxis: '+z' }
    ));
    const beaconBody = markNamedPart(makeMesh('beacon_housing', beaconBodyGeo, matTrim));
    beaconBody.position.set(0, L.beaconY, 0.018 * S);
    animGroup.add(beaconBody);
    beaconBodyGeo.dispose();

    const lensGeo = makeLatheProfile([
      [0, 0],
      [L.rLens, 0],
      [L.rLens * 0.96, 0.014 * S],
      [L.rLens * 0.72, 0.028 * S],
      [0, 0.034 * S]
    ], 16);
    lensGeo.rotateX(Math.PI / 2);

    const visorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rLens * 2.15, 0.024 * S, 0.072 * S, 0.008 * S, 1, 2.5));
    const bezelGeo = new THREE.TorusGeometry(L.rLens * 1.04, 0.010 * S, 8, 16);

    for (const [side, sx] of [['l', -1], ['r', 1]]) {
      const lx = sx * 0.108 * S;
      const lz = 0.018 * S + L.beaconD * 0.5 - 0.022 * S;
      const lens = markNamedPart(makeMesh(`beacon_lens_${side}`, lensGeo, matBeaconLens, false));
      lens.position.set(lx, L.beaconY, lz);
      animGroup.add(lens);

      const bezel = makeMesh(`beacon_bezel_${side}`, bezelGeo, matPost);
      bezel.position.set(lx, L.beaconY, lz + 0.008 * S);
      animGroup.add(bezel);

      const visor = makeMesh(`beacon_visor_${side}`, visorGeo, matTrim);
      visor.position.set(lx, L.beaconY + L.rLens + 0.008 * S, lz + 0.032 * S);
      visor.rotation.x = 0.14;
      animGroup.add(visor);
    }
    lensGeo.dispose();
    visorGeo.dispose();
    bezelGeo.dispose();

    // Solar panel mast & tilted photovoltaic array
    const solarPivotY = L.beaconY + L.beaconH * 0.5 + 0.115 * S;
    makeStrutBetween('solar_mast_strut', [0, L.beaconY + L.beaconH * 0.5 - 0.015 * S, -0.015 * S], [0, solarPivotY + 0.01 * S, -0.02 * S], 0.020 * S, matPost, {
      embed: 0.012 * S, parent: animGroup
    });

    const solarGroup = makeGroup('solar_panel_group');
    solarGroup.position.set(0, solarPivotY, -0.018 * S);
    solarGroup.rotation.x = 0.36;
    animGroup.add(solarGroup);

    const solarW = 0.36 * S;
    const solarD = 0.24 * S;
    const solarFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(solarW, 0.028 * S, solarD, 0.009 * S, 1, 2.8));
    const solarFrame = markNamedPart(makeMesh('solar_panel_frame', solarFrameGeo, matPost));
    solarGroup.add(solarFrame);
    solarFrameGeo.dispose();

    const matSolarCells = makeCanvasDecal('mat_solar_cells_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#182A4A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6FA8DC';
      ctx2d.lineWidth = 4;
      const cols = 4;
      const rows = 3;
      for (let c = 1; c < cols; c++) {
        ctx2d.beginPath();
        ctx2d.moveTo((w / cols) * c, 0);
        ctx2d.lineTo((w / cols) * c, h);
        ctx2d.stroke();
      }
      for (let r = 1; r < rows; r++) {
        ctx2d.beginPath();
        ctx2d.moveTo(0, (h / rows) * r);
        ctx2d.lineTo(w, (h / rows) * r);
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#9FC5E8';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 256, height: 192, roughness: 0.16, metalness: 0.35, transparent: false });

    mountSurfaceDecal('solar_panel_cells', solarFrame, matSolarCells, [solarW * 0.88, solarD * 0.84], {
      face: '+y',
      surfaceOffset: 0.004 * S,
      parent: solarGroup
    });

    topSocketY = solarPivotY + 0.075 * S;
  }

  // --- 6. Pedestrian Push-Button Call Box (Structure Knob) ---
  if (hasCallButton) {
    const callClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.45, 0.056 * S, L.rPost * 2.45, 0.012 * S, 1, 2.6));
    const callClamp = makeMesh('call_box_clamp', callClampGeo, matTrim);
    callClamp.position.set(0, L.callBoxY, 0);
    animGroup.add(callClamp);
    callClampGeo.dispose();

    const callBoxZ = L.rPost + L.callBoxD * 0.5 + 0.006 * S;
    const callBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.callBoxW, L.callBoxH, L.callBoxD, 0.018 * S, {
      segments: 2, smoothness: L.sm
    }));
    const callBox = markNamedPart(makeMesh('call_box_housing', callBoxGeo, matBumper));
    callBox.position.set(0, L.callBoxY, callBoxZ);
    animGroup.add(callBox);
    callBoxGeo.dispose();

    const callHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.callBoxW + 0.018 * S, 0.022 * S, L.callBoxD + 0.034 * S, 0.008 * S, 1, 2.8));
    const callHood = makeMesh('call_box_hood', callHoodGeo, matTrim);
    callHood.position.set(0, L.callBoxY + L.callBoxH * 0.5 + 0.004 * S, callBoxZ + 0.012 * S);
    callHood.rotation.x = 0.10;
    animGroup.add(callHood);
    callHoodGeo.dispose();

    const buttonY = L.callBoxY - L.callBoxH * 0.22;
    const buttonZ = callBoxZ + L.callBoxD * 0.5;
    const btnRingGeo = new THREE.TorusGeometry(L.rButton * 1.12, 0.008 * S, 8, 16);
    const btnRing = makeMesh('call_button_ring', btnRingGeo, matButtonGlow, false);
    btnRing.position.set(0, buttonY, buttonZ + 0.004 * S);
    animGroup.add(btnRing);
    btnRingGeo.dispose();

    const btnPlungerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rButton, 0],
      [L.rButton * 0.92, 0.016 * S],
      [L.rButton * 0.65, 0.024 * S],
      [0, 0.026 * S]
    ], 14));
    btnPlungerGeo.rotateX(Math.PI / 2);
    const btnPlunger = markNamedPart(makeMesh('call_button_plunger', btnPlungerGeo, matPost));
    btnPlunger.position.set(0, buttonY, buttonZ - 0.002 * S);
    animGroup.add(btnPlunger);
    btnPlungerGeo.dispose();

    const matCallDecal = makeCanvasDecal('mat_call_box_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7F9FC';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#1E242B';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#1E242B';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('PUSH BUTTON', w * 0.5, h * 0.40, w - 32);
      ctx2d.fillText('TO CROSS', w * 0.5, h * 0.72, w - 32);
    }, { width: 256, height: 160, roughness: 0.36, metalness: 0.04 });

    mountSurfaceDecal('call_box_decal', callBox, matCallDecal, [L.callBoxW * 0.80, L.callBoxH * 0.36], {
      face: '+z',
      offsetUV: [0, 0.056 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  frontBoltGeo.dispose();

  // --- 7. Sockets & Colliders ---
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.subPlaqueY - L.subPlaqueH * 0.5 - 0.18 * S, L.rPost + 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, flangeMesh], {
    name: 'col_sign_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([postMesh, signPlate, subPlaque], {
    name: 'col_sign_post',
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