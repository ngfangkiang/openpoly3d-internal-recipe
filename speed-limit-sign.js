// Asset: speed_limit_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Stylized roadside speed limit sign with concrete plinth, U-bolt hardware, advisory plaque, and solar LED beacon.
// Archetype: interactive_prop | Rig: static_diorama | Faces +Z | Grounded at y = 0

export const meta = {
  id: 'speed_limit_sign',
  name: 'Speed Limit Sign',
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
  affordances: ['placeable_floor', 'roadside_signage', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['road', 'sign', 'traffic', 'speed_limit', 'street', 'city', 'signage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of post or solar beacon housing for status signifiers or birds',
    slot_1: 'Mid-post side mount for auxiliary street blades, radar sensors, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'us_highway',
      options: ['us_highway', 'eu_metric', 'school_zone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.55,
      min: 2.10,
      max: 3.30,
      step: 0.15
    },
    hasSolarBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasAdvisoryPlaque: {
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
      label: 'Highway Speed Sign',
      values: { colorway: 'us_highway', accentColor: '', postHeight: 2.55, hasSolarBeacon: true, hasAdvisoryPlaque: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Metric Post',
      values: { colorway: 'eu_metric', accentColor: '', postHeight: 2.10, hasSolarBeacon: false, hasAdvisoryPlaque: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall School Zone Beacon',
      values: { colorway: 'school_zone', accentColor: '', postHeight: 3.30, hasSolarBeacon: true, hasAdvisoryPlaque: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Flasher Active',
      values: { colorway: 'school_zone', accentColor: '#FF9E2C', postHeight: 2.70, hasSolarBeacon: true, hasAdvisoryPlaque: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Metric Sign With Plaque',
      values: { colorway: 'eu_metric', accentColor: '#00E5FF', postHeight: 2.40, hasSolarBeacon: false, hasAdvisoryPlaque: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'pedestrian_crosswalk_sign',
    'traffic_light_pole',
    'roadside_safety_cone',
    'street_parking_meter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['us_highway', 'eu_metric', 'school_zone'], 'us_highway');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.10, 3.30, 2.55);
  const hasSolarBeacon = options.hasSolarBeacon !== undefined ? Boolean(options.hasSolarBeacon) : true;
  const hasAdvisoryPlaque = options.hasAdvisoryPlaque !== undefined ? Boolean(options.hasAdvisoryPlaque) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasSolarBeacon, hasAdvisoryPlaque, nightMode, scale: scaleVal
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
    us_highway: {
      plinth: '#8A919B',
      post: '#B4BFC9',
      darkIron: '#373E47',
      frame: '#DCE3EA',
      hazard: '#E5A93B',
      beacon: '#FF9E2C',
      reflector: '#E84545',
      faceBg: '#F6F8FA',
      faceBorder: '#1D232A',
      faceInk: '#1A1F26',
      speedNum: '55',
      topText: 'SPEED LIMIT',
      subText: 'RADAR ENFORCED',
      isMetricRing: false
    },
    eu_metric: {
      plinth: '#7E8690',
      post: '#A8B5C2',
      darkIron: '#343B44',
      frame: '#D6DEE6',
      hazard: '#D94343',
      beacon: '#FF9E2C',
      reflector: '#F5B82E',
      faceBg: '#F9FAFC',
      faceBorder: '#C93038',
      faceInk: '#1B2028',
      speedNum: '60',
      topText: 'MAX KM/H',
      subText: 'ZONE AHEAD',
      isMetricRing: true
    },
    school_zone: {
      plinth: '#858D96',
      post: '#AEB9C4',
      darkIron: '#2F3640',
      frame: '#D9DF3A',
      hazard: '#2C323B',
      beacon: '#FF9E2C',
      reflector: '#FFAE2B',
      faceBg: '#E6F04A',
      faceBorder: '#1B2026',
      faceInk: '#161A20',
      speedNum: '25',
      topText: 'SCHOOL ZONE',
      subText: 'WHEN FLASHING',
      isMetricRing: false
    }
  };

  const pal = PALETTES[colorway] || PALETTES.us_highway;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const smooth = roleProfile.smoothness || 2.35;

  const S = scaleVal;
  const plinthW = 0.44 * S;
  const plinthH = 0.16 * S;
  const plinthD = 0.44 * S;
  const flangeW = 0.24 * S;
  const flangeH = 0.028 * S;
  const rPost = 0.042 * S;
  const postTopY = postHeight * S;
  const boardW = 0.68 * S;
  const boardH = colorway === 'eu_metric' ? 0.68 * S : 0.84 * S;
  const boardD = 0.052 * S;
  const boardCenterY = postTopY - boardH * 0.46 - 0.06 * S;
  const boardZ = rPost + 0.024 * S + boardD * 0.5;
  const plaqueW = 0.60 * S;
  const plaqueH = 0.24 * S;
  const plaqueD = 0.044 * S;
  const plaqueCenterY = boardCenterY - boardH * 0.5 - plaqueH * 0.5 - 0.055 * S;
  const plaqueZ = rPost + 0.024 * S + plaqueD * 0.5;
  const beaconBaseY = postTopY + 0.02 * S;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, flangeW, flangeH, rPost, postTopY,
    boardW, boardH, boardD, boardCenterY, boardZ,
    plaqueW, plaqueH, plaqueD, plaqueCenterY, plaqueZ, beaconBaseY
  });

  const matPlinth = makeMat('mat_sign_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matPost = makeMat('mat_sign_post', 'metal_hardware', {
    color: pal.post, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_sign_iron', 'metal_hardware', {
    color: pal.darkIron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matFrame = makeMat('mat_sign_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.42, metalness: 0.14
  });
  const matHazard = makeMat('mat_sign_hazard', 'secondary_trim', {
    color: pal.hazard, roughness: 0.68, metalness: 0.04, microKind: 'rubber'
  });
  const matSolarBody = makeMat('mat_solar_body', 'secondary_trim', {
    color: '#2A3340', roughness: 0.46, metalness: 0.28, hdrMetalness: 0.60
  });
  const matBeaconGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#FFE0A3', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matReflector = makeMat('mat_sign_reflector', 'emissive_core', {
    color: pal.reflector, roughness: 0.18, metalness: 0.12,
    emissive: pal.reflector, emissiveIntensity: nightMode ? 0.95 : 0.08,
    dayEmissive: pal.reflector, dayEmissiveIntensity: 0.08,
    nightEmissive: pal.reflector, nightEmissiveIntensity: 0.95
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.us_highway;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_sign_plinth) matByName.mat_sign_plinth.color.set(p.plinth);
    if (matByName.mat_sign_post) matByName.mat_sign_post.color.set(p.post);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.darkIron);
    if (matByName.mat_sign_frame) matByName.mat_sign_frame.color.set(p.frame);
    if (matByName.mat_sign_hazard) matByName.mat_sign_hazard.color.set(p.hazard);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.22);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.55);
    }
    if (matByName.mat_sign_reflector) {
      matByName.mat_sign_reflector.color.set(p.reflector);
      setDayEmissive(matByName.mat_sign_reflector, p.reflector, 0.08);
      setNightEmissive(matByName.mat_sign_reflector, p.reflector, 0.95);
    }
  });

  // 1. Concrete Plinth, Steel Base Flange & Anchor Bolts
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, { segments: 2, smoothness: smooth, taper: 0.88 });
  const plinthMesh = markNamedPart(makeMesh('sign_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flangeW + 0.04 * S, 0.024 * S, L.flangeW + 0.04 * S, 0.008 * S, 1, 2.5));
  const collarMesh = makeMesh('sign_plinth_collar', collarGeo, matPlinth);
  collarMesh.position.set(0, L.plinthH + 0.004 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flangeW, L.flangeH, L.flangeW, 0.008 * S, 1, 2.8));
  const flangeMesh = markNamedPart(makeMesh('sign_base_flange', flangeGeo, matIron));
  flangeMesh.position.set(0, L.plinthH + L.flangeH * 0.5 + 0.006 * S, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.024 * S, 6);
  const boltOff = L.flangeW * 0.34;
  for (const [bx, sx] of [['l', 1], ['r', -1]]) {
    for (const [bz, sz] of [['f', 1], ['b', -1]]) {
      const bolt = makeMesh(`sign_anchor_bolt_${bx}_${bz}`, boltGeo, matPost);
      bolt.position.set(sx * boltOff, L.plinthH + L.flangeH + 0.012 * S, sz * boltOff);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Sculpted Galvanized Steel Post, Protective Bumper Sleeve & Rain Cap
  const postBaseY = L.plinthH - 0.02 * S;
  const postGeo = makeLatheProfile([
    [0, postBaseY],
    [L.rPost * 1.38, postBaseY],
    [L.rPost * 1.34, postBaseY + 0.06 * S],
    [L.rPost * 1.06, postBaseY + 0.10 * S],
    [L.rPost, postBaseY + 0.14 * S],
    [L.rPost * 0.96, L.postTopY - 0.03 * S],
    [L.rPost * 1.10, L.postTopY - 0.015 * S],
    [L.rPost * 1.06, L.postTopY + 0.012 * S],
    [L.rPost * 0.65, L.postTopY + 0.030 * S],
    [0, L.postTopY + 0.034 * S]
  ], 14);
  const postMesh = markNamedPart(makeMesh('sign_post', postGeo, matPost));
  animGroup.add(postMesh);
  postGeo.dispose();

  const bumperH = 0.34 * S;
  const bumperY = L.plinthH + L.flangeH + 0.16 * S;
  const bumperGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.24, 0],
    [L.rPost * 1.32, 0.025 * S],
    [L.rPost * 1.32, bumperH - 0.025 * S],
    [L.rPost * 1.24, bumperH],
    [0, bumperH]
  ], 14);
  const bumperMesh = markNamedPart(makeMesh('sign_bumper_sleeve', bumperGeo, matHazard));
  bumperMesh.position.set(0, bumperY, 0);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  const reflGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.095 * S, 0.022 * S, 0.006 * S, 1, 2.4));
  for (const [rTag, sz] of [['front', 1], ['back', -1]]) {
    const refl = makeMesh(`sign_post_reflector_${rTag}`, reflGeo, matReflector, false);
    refl.position.set(0, bumperY + bumperH * 0.5, sz * (L.rPost * 1.32 + 0.006 * S));
    animGroup.add(refl);
  }
  reflGeo.dispose();

  // 3. Main Speed Limit Signboard (Recessed Bezel + Inner Face Plate + 512px Canvas Decal)
  const boardFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.boardW, L.boardH, L.boardD, 0.032 * S, 0.014 * S, 0.016 * S, { upAxis: '+z' }
  ));
  const boardFrame = markNamedPart(makeMesh('sign_board_frame', boardFrameGeo, matFrame));
  boardFrame.position.set(0, L.boardCenterY, L.boardZ);
  animGroup.add(boardFrame);
  boardFrameGeo.dispose();

  const plateW = L.boardW - 0.068 * S;
  const plateH = L.boardH - 0.068 * S;
  const plateD = 0.010 * S;
  const boardPlateGeo = makeRoundedBox(plateW, plateH, plateD, 0.012 * S, 1, 2.4);
  const boardPlate = markNamedPart(makeMesh('sign_board_plate', boardPlateGeo, matFrame));
  boardPlate.position.set(0, L.boardCenterY, L.boardZ + L.boardD * 0.5 - 0.014 * S + plateD * 0.5);
  animGroup.add(boardPlate);
  boardPlateGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_speed_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.faceBg;
    ctx2d.fillRect(0, 0, w, h);

    if (pal.isMetricRing) {
      const cx = w * 0.5;
      const cy = h * 0.52;
      const rOuter = Math.min(w, h) * 0.43;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
      ctx2d.fillStyle = '#C93038';
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rOuter * 0.74, 0, Math.PI * 2);
      ctx2d.fillStyle = '#F9FAFC';
      ctx2d.fill();
      ctx2d.fillStyle = pal.faceInk;
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.font = '900 185px Arial, sans-serif';
      ctx2d.fillText(pal.speedNum, cx, cy + 8, rOuter * 1.28);
      ctx2d.font = '800 36px Arial, sans-serif';
      ctx2d.fillStyle = '#525B66';
      ctx2d.fillText(pal.topText, cx, h * 0.09, w * 0.84);
    } else {
      const pad = 20;
      ctx2d.strokeStyle = pal.faceBorder;
      ctx2d.lineWidth = 18;
      ctx2d.strokeRect(pad, pad, w - pad * 2, h - pad * 2);

      if (colorway === 'school_zone') {
        ctx2d.fillStyle = '#1B2026';
        ctx2d.fillRect(pad + 12, pad + 12, w - (pad + 12) * 2, h * 0.22);
        ctx2d.fillStyle = '#E6F04A';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.font = '900 50px Arial, sans-serif';
        ctx2d.fillText(pal.topText, w * 0.5, pad + 12 + h * 0.11, w - 96);
        ctx2d.fillStyle = pal.faceInk;
        ctx2d.font = '800 44px Arial, sans-serif';
        ctx2d.fillText('SPEED LIMIT', w * 0.5, h * 0.39, w - 96);
        ctx2d.font = '900 225px Arial, sans-serif';
        ctx2d.fillText(pal.speedNum, w * 0.5, h * 0.70, w - 96);
      } else {
        ctx2d.fillStyle = pal.faceInk;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.font = '900 68px Arial, sans-serif';
        ctx2d.fillText('SPEED', w * 0.5, h * 0.18, w - 96);
        ctx2d.fillText('LIMIT', w * 0.5, h * 0.32, w - 96);
        ctx2d.font = '900 240px Arial, sans-serif';
        ctx2d.fillText(pal.speedNum, w * 0.5, h * 0.68, w - 96);
      }
    }
  }, { width: 512, height: 512, roughness: 0.38, metalness: 0.06 });

  mountSurfaceDecal('sign_board_decal', boardPlate, matSignDecal, [plateW * 0.94, plateH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Back-3/4 Detail: Stiffening Z-Rails, U-Bolt Clamps, Hex Nuts & Municipal Sticker
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.80, 0.044 * S, 0.026 * S, 0.006 * S, 1, 2.5));
  const clampBandGeo = makeTaperedTube([
    [-L.rPost * 1.18, 0, L.rPost * 0.55],
    [-L.rPost * 1.24, 0, -L.rPost * 0.72],
    [0, 0, -L.rPost * 1.32],
    [L.rPost * 1.24, 0, -L.rPost * 0.72],
    [L.rPost * 1.18, 0, L.rPost * 0.55]
  ], 0.011 * S, 14, 8, { profile: 'strap', aspect: 1.5, normalHint: [0, 1, 0] });
  const nutGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.018 * S, 6);
  nutGeo.rotateX(Math.PI * 0.5);

  const railOffsets = [L.boardH * 0.28, -L.boardH * 0.28];
  for (const [rIdx, dy] of railOffsets.entries()) {
    const ry = L.boardCenterY + dy;
    const rail = makeMesh(`sign_back_rail_${rIdx + 1}`, railGeo, matPost);
    rail.position.set(0, ry, L.boardZ - L.boardD * 0.5 - 0.009 * S);
    animGroup.add(rail);

    const clampBand = makeMesh(`sign_post_clamp_${rIdx + 1}`, clampBandGeo, matIron);
    clampBand.position.set(0, ry, 0);
    animGroup.add(clampBand);

    for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
      const nut = makeMesh(`sign_clamp_nut_${rIdx + 1}_${sTag}`, nutGeo, matPost);
      nut.position.set(sx * (L.rPost * 1.15), ry, L.boardZ - L.boardD * 0.5 - 0.018 * S);
      animGroup.add(nut);
    }
  }
  railGeo.dispose();
  clampBandGeo.dispose();
  nutGeo.dispose();

  const matBackSticker = makeCanvasDecal('mat_sign_back_sticker', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8ECF0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B323B';
    ctx2d.fillRect(10, 10, w - 20, 26);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = '700 16px Arial, sans-serif';
    ctx2d.fillText('DOT ASSET #048', w * 0.5, 23, w - 28);
    ctx2d.fillStyle = '#1E242B';
    for (let i = 0; i < 18; i++) {
      const bw = (i % 3 === 0) ? 6 : 3;
      ctx2d.fillRect(18 + i * 12, 44, bw, 30);
    }
  }, { width: 256, height: 96, roughness: 0.52, metalness: 0.02 });
  mountSurfaceDecal('sign_back_sticker', boardFrame, matBackSticker, [0.18 * S, 0.07 * S], {
    face: '-z',
    offsetUV: [0.15 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Optional Lower Advisory Plaque (Structure Knob)
  if (hasAdvisoryPlaque) {
    const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      L.plaqueW, L.plaqueH, L.plaqueD, 0.022 * S, 0.010 * S, 0.012 * S, { upAxis: '+z' }
    ));
    const plaqueFrame = markNamedPart(makeMesh('sign_plaque_frame', plaqueFrameGeo, matFrame));
    plaqueFrame.position.set(0, L.plaqueCenterY, L.plaqueZ);
    animGroup.add(plaqueFrame);
    plaqueFrameGeo.dispose();

    const pPlateW = L.plaqueW - 0.048 * S;
    const pPlateH = L.plaqueH - 0.048 * S;
    const pPlateD = 0.008 * S;
    const plaquePlateGeo = makeRoundedBox(pPlateW, pPlateH, pPlateD, 0.008 * S, 1, 2.4);
    const plaquePlate = makeMesh('sign_plaque_plate', plaquePlateGeo, matFrame);
    plaquePlate.position.set(0, L.plaqueCenterY, L.plaqueZ + L.plaqueD * 0.5 - 0.010 * S + pPlateD * 0.5);
    animGroup.add(plaquePlate);
    plaquePlateGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.faceBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.faceBorder;
      ctx2d.lineWidth = 14;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.fillStyle = pal.faceInk;
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.font = '900 54px Arial, sans-serif';
      ctx2d.fillText(pal.subText, w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 192, roughness: 0.40, metalness: 0.06 });

    mountSurfaceDecal('sign_plaque_decal', plaquePlate, matPlaqueDecal, [pPlateW * 0.94, pPlateH * 0.92], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });

    const pRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW * 0.72, 0.036 * S, 0.024 * S, 0.005 * S, 1, 2.5));
    const pRail = makeMesh('sign_plaque_back_rail', pRailGeo, matPost);
    pRail.position.set(0, L.plaqueCenterY, L.plaqueZ - L.plaqueD * 0.5 - 0.008 * S);
    animGroup.add(pRail);
    pRailGeo.dispose();

    const pBridge = makeStrutBetween(
      'sign_plaque_bridge',
      [0, L.plaqueCenterY, -L.rPost * 0.5],
      [0, L.plaqueCenterY, L.plaqueZ - L.plaqueD * 0.4],
      0.022 * S,
      matIron,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(pBridge);
  }

  // 5. Optional Top Solar Panel & Flashing Amber Beacon Assembly (Structure Knob)
  let topSocketY = L.postTopY + 0.036 * S;
  if (hasSolarBeacon) {
    const crossBarW = 0.42 * S;
    const crossBarY = L.beaconBaseY + 0.045 * S;
    const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossBarW, 0.046 * S, 0.064 * S, 0.012 * S, 1, 2.6));
    const crossBar = markNamedPart(makeMesh('sign_beacon_crossbar', crossBarGeo, matIron));
    crossBar.position.set(0, crossBarY, 0);
    animGroup.add(crossBar);
    crossBarGeo.dispose();

    makeStrutBetween(
      'sign_beacon_stem',
      [0, L.postTopY - 0.02 * S, 0],
      [0, crossBarY, 0],
      0.028 * S,
      matIron,
      { embed: 0.015 * S, radialSeg: 10, parent: animGroup }
    );

    const lampBaseGeo = makeLatheProfile([
      [0, 0],
      [0.056 * S, 0],
      [0.056 * S, 0.026 * S],
      [0.048 * S, 0.036 * S],
      [0, 0.036 * S]
    ], 12);
    const domeGeo = makeLatheProfile([
      [0, 0],
      [0.046 * S, 0],
      [0.046 * S, 0.052 * S],
      [0.036 * S, 0.082 * S],
      [0.018 * S, 0.098 * S],
      [0, 0.102 * S]
    ], 12);
    const coreGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);

    for (const [bTag, sx] of [['l', 1], ['r', -1]]) {
      const bx = sx * (crossBarW * 0.36);
      const lampBase = makeMesh(`sign_beacon_base_${bTag}`, lampBaseGeo, matIron);
      lampBase.position.set(bx, crossBarY + 0.016 * S, 0);
      animGroup.add(lampBase);

      const core = makeMesh(`sign_beacon_core_${bTag}`, coreGeo, matBeaconCore, false);
      core.position.set(bx, crossBarY + 0.074 * S, 0);
      animGroup.add(core);

      const dome = makeMesh(`sign_beacon_dome_${bTag}`, domeGeo, matBeaconGlass, false);
      dome.position.set(bx, crossBarY + 0.046 * S, 0);
      animGroup.add(dome);
    }
    lampBaseGeo.dispose();
    domeGeo.dispose();
    coreGeo.dispose();

    // Angled Rear-Top Solar Panel
    const solarPivotY = crossBarY + 0.12 * S;
    const solarPivotZ = -0.05 * S;
    makeStrutBetween(
      'sign_solar_arm',
      [0, crossBarY + 0.01 * S, -0.01 * S],
      [0, solarPivotY, solarPivotZ],
      0.018 * S,
      matIron,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );

    const solarW = 0.36 * S;
    const solarD = 0.24 * S;
    const solarH = 0.028 * S;
    const solarFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(solarW, solarH, solarD, 0.008 * S, 1, 2.5));
    const solarFrame = markNamedPart(makeMesh('sign_solar_panel', solarFrameGeo, matSolarBody));
    solarFrame.position.set(0, solarPivotY + 0.014 * S, solarPivotZ);
    solarFrame.rotation.x = 0.34;
    animGroup.add(solarFrame);
    solarFrameGeo.dispose();

    const matSolarDecal = makeCanvasDecal('mat_solar_cells_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#14294A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6FB5E8';
      ctx2d.lineWidth = 4;
      for (let i = 1; i < 6; i++) {
        ctx2d.beginPath();
        ctx2d.moveTo((w / 6) * i, 8);
        ctx2d.lineTo((w / 6) * i, h - 8);
        ctx2d.stroke();
      }
      for (let j = 1; j < 4; j++) {
        ctx2d.beginPath();
        ctx2d.moveTo(8, (h / 4) * j);
        ctx2d.lineTo(w - 8, (h / 4) * j);
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#9BC8E8';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 256, height: 192, roughness: 0.16, metalness: 0.35 });

    mountSurfaceDecal('sign_solar_cells', solarFrame, matSolarDecal, [solarW * 0.88, solarD * 0.86], {
      face: '+y',
      surfaceOffset: 0.004 * S,
      parent: solarFrame
    });

    topSocketY = solarPivotY + 0.08 * S;
  }

  // 6. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rPost + 0.01 * S, L.postTopY * 0.56, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider([plinthMesh, postMesh], {
    name: 'col_sign_post_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([boardFrame], {
    name: 'col_sign_board',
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