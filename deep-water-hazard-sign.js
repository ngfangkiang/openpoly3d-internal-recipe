// Asset: deep_water_hazard_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Role: luminaire_signage
// Features: Beveled marine warning board, depth sub-plaque, solar beacon, lifebuoy rack, day/night emissive

export const meta = {
  id: 'deep_water_hazard_sign',
  name: 'Deep Water Hazard Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'illuminated_night', 'hazard_signifier', 'customizable_colorway'],
  sceneTags: ['waterfront', 'hazard', 'sign', 'deep_water', 'safety', 'harbor', 'warning', 'coastal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the sign post or beacon cap for birds, antennas, or status VFX',
    front_entry: 'Ground point directly in front of the sign face for cones or floor markers',
    side_mount_l: 'Left post flank mount for auxiliary warning plaques or lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'coastal_yellow',
      options: ['coastal_yellow', 'maritime_red', 'weathered_harbor']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.65,
      min: 2.15,
      max: 3.35,
      step: 0.10
    },
    hasWarningBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLifeRingRack: {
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
      label: 'Coastal Hazard Station',
      values: { colorway: 'coastal_yellow', accentColor: '', signHeight: 2.65, hasWarningBeacon: true, hasLifeRingRack: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dock Post',
      values: { colorway: 'weathered_harbor', accentColor: '', signHeight: 2.15, hasWarningBeacon: false, hasLifeRingRack: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Harbor Safety Tower',
      values: { colorway: 'maritime_red', accentColor: '', signHeight: 3.35, hasWarningBeacon: true, hasLifeRingRack: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Beacon Active',
      values: { colorway: 'coastal_yellow', accentColor: '#FF9E2C', signHeight: 2.75, hasWarningBeacon: true, hasLifeRingRack: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Beacon-Only Warning Post',
      values: { colorway: 'maritime_red', accentColor: '#00E5FF', signHeight: 2.55, hasWarningBeacon: true, hasLifeRingRack: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'lifebuoy_rescue_station',
    'wooden_pier_bollard',
    'harbor_channel_buoy',
    'coastal_warning_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['coastal_yellow', 'maritime_red', 'weathered_harbor'], 'coastal_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signHeight = clamp(options.signHeight, 2.15, 3.35, 2.65);
  const hasWarningBeacon = options.hasWarningBeacon !== undefined ? Boolean(options.hasWarningBeacon) : true;
  const hasLifeRingRack = options.hasLifeRingRack !== undefined ? Boolean(options.hasLifeRingRack) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, signHeight, hasWarningBeacon, hasLifeRingRack, nightMode, scale: scaleVal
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
    coastal_yellow: {
      concrete: '#7D848C',
      steel: '#A9B5C2',
      iron: '#363D47',
      signBg: '#F4C430',
      signTrim: '#232830',
      headerRed: '#C9343B',
      buoy: '#E85D2A',
      buoyBand: '#F2F5F8',
      rope: '#C9B38C',
      beacon: '#FF9E2C'
    },
    maritime_red: {
      concrete: '#737A84',
      steel: '#B8C4D0',
      iron: '#2E3540',
      signBg: '#EEF2F5',
      signTrim: '#B82E36',
      headerRed: '#C42832',
      buoy: '#D93B3B',
      buoyBand: '#FFF6E5',
      rope: '#D1BC94',
      beacon: '#FF4B3E'
    },
    weathered_harbor: {
      concrete: '#69727A',
      steel: '#8895A3',
      iron: '#2C333B',
      signBg: '#E2B63B',
      signTrim: '#2B313A',
      headerRed: '#A83232',
      buoy: '#D96432',
      buoyBand: '#E8E4DA',
      rope: '#A99573',
      beacon: '#FFAE38'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.coastal_yellow;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const smooth = roleProfile.smoothness || 2.4;
  const totalH = signHeight * S;
  const plinthW = 0.56 * S;
  const plinthH = 0.24 * S;
  const plinthD = 0.56 * S;
  const collarH = 0.065 * S;
  const flangeH = 0.042 * S;
  const rFlange = 0.145 * S;
  const rPost = 0.056 * S;
  const postBaseY = plinthH + collarH;
  const postTopY = hasWarningBeacon ? totalH - 0.30 * S : totalH;
  const postH = Math.max(1.2 * S, postTopY - postBaseY);
  const signW = 0.78 * S;
  const signH = 0.94 * S;
  const signD = 0.056 * S;
  const signCenterY = postTopY - signH * 0.54 - 0.08 * S;
  const signCenterZ = rPost + signD * 0.5 + 0.026 * S;
  const subW = 0.64 * S;
  const subH = 0.21 * S;
  const subD = 0.044 * S;
  const subCenterY = signCenterY - signH * 0.5 - subH * 0.5 - 0.045 * S;
  const subCenterZ = rPost + subD * 0.5 + 0.024 * S;
  const rBuoy = 0.22 * S;
  const rBuoyTube = 0.064 * S;
  const buoyMountY = Math.max(postBaseY + 0.58 * S, subCenterY - 0.28 * S);
  const rBeacon = 0.082 * S;

  const L = strictLayout({
    S, smooth, totalH, plinthW, plinthH, plinthD, collarH, flangeH,
    rFlange, rPost, postBaseY, postTopY, postH,
    signW, signH, signD, signCenterY, signCenterZ,
    subW, subH, subD, subCenterY, subCenterZ,
    rBuoy, rBuoyTube, buoyMountY, rBeacon
  });

  const matConcrete = makeMat('mat_sign_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_sign_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matIron = makeMat('mat_sign_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84
  });
  const matSignBody = makeMat('mat_sign_body', 'primary_surface', {
    color: pal.signBg, roughness: 0.42, metalness: 0.14
  });
  const matSignTrim = makeMat('mat_sign_trim', 'secondary_trim', {
    color: pal.signTrim, roughness: 0.38, metalness: 0.22
  });
  const matBuoy = makeMat('mat_buoy_orange', 'cloth_accent', {
    color: pal.buoy, roughness: 0.46, metalness: 0.04
  });
  const matBuoyBand = makeMat('mat_buoy_band', 'secondary_trim', {
    color: pal.buoyBand, roughness: 0.34, metalness: 0.08
  });
  const matRope = makeMat('mat_rescue_rope', 'wood_natural', {
    color: pal.rope, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#FFE9B8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.15,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matDownlight = makeMat('mat_sign_downlight', 'emissive_core', {
    color: '#FFF4D6', roughness: 0.16, metalness: 0.10,
    emissive: '#FFE8B0', emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: '#FFE8B0', dayEmissiveIntensity: 0.12,
    nightEmissive: '#FFE8B0', nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.coastal_yellow;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_sign_concrete) matByName.mat_sign_concrete.color.set(p.concrete);
    if (matByName.mat_sign_steel) matByName.mat_sign_steel.color.set(p.steel);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.iron);
    if (matByName.mat_sign_body) matByName.mat_sign_body.color.set(p.signBg);
    if (matByName.mat_sign_trim) matByName.mat_sign_trim.color.set(p.signTrim);
    if (matByName.mat_buoy_orange) matByName.mat_buoy_orange.color.set(p.buoy);
    if (matByName.mat_buoy_band) matByName.mat_buoy_band.color.set(p.buoyBand);
    if (matByName.mat_rescue_rope) matByName.mat_rescue_rope.color.set(p.rope);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.22);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.65);
    }
    if (matByName.mat_sign_downlight) {
      setDayEmissive(matByName.mat_sign_downlight, '#FFE8B0', 0.12);
      setNightEmissive(matByName.mat_sign_downlight, '#FFE8B0', 1.45);
    }
  });

  // 1. Concrete Plinth, Stepped Collar & Steel Anchor Flange
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 2, L.smooth, 0.90));
  const plinthMesh = markNamedPart(makeMesh('sign_plinth_base', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.78, L.collarH, L.plinthD * 0.78, 0.018 * S, 2, L.smooth, 0.94));
  const collarMesh = markNamedPart(makeMesh('sign_plinth_collar', collarGeo, matConcrete));
  collarMesh.position.set(0, L.plinthH + L.collarH * 0.5 - 0.008 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.14 * S, 0.088 * S, 0.016 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`plinth_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matIron);
      bumper.position.set(sx * (L.plinthW * 0.42), 0.075 * S, sz * (L.plinthD * 0.42));
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, L.flangeH * 0.65],
    [L.rFlange * 0.78, L.flangeH],
    [L.rPost * 1.24, L.flangeH],
    [L.rPost * 1.24, L.flangeH + 0.055 * S],
    [L.rPost * 1.02, L.flangeH + 0.078 * S],
    [0, L.flangeH + 0.078 * S]
  ], 16));
  const flangeMesh = markNamedPart(makeMesh('sign_base_flange', flangeGeo, matIron));
  flangeMesh.position.set(0, L.postBaseY - 0.012 * S, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.032 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const bolt = makeMesh(`base_anchor_bolt_${i + 1}`, boltGeo, matSteel);
    bolt.position.set(Math.cos(ang) * L.rFlange * 0.72, L.postBaseY + L.flangeH * 0.65, Math.sin(ang) * L.rFlange * 0.72);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Main Galvanized Marine Post & Reflective Sleeve Bands
  const postGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.08, 0],
    [L.rPost * 1.04, L.postH * 0.14],
    [L.rPost, L.postH * 0.18],
    [L.rPost * 0.96, L.postH * 0.96],
    [L.rPost * 1.08, L.postH * 0.985],
    [L.rPost * 1.08, L.postH],
    [0, L.postH]
  ], 16);
  const postMesh = markNamedPart(makeMesh('sign_main_post', postGeo, matSteel));
  postMesh.position.set(0, L.postBaseY, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const bandGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.12, 0],
    [L.rPost * 1.14, 0.02 * S],
    [L.rPost * 1.14, 0.12 * S],
    [L.rPost * 1.12, 0.14 * S],
    [0, 0.14 * S]
  ], 16);
  const bandLow = makeMesh('post_hazard_band_low', bandGeo, matSignBody);
  bandLow.position.set(0, L.postBaseY + 0.24 * S, 0);
  animGroup.add(bandLow);
  const bandMid = makeMesh('post_hazard_band_mid', bandGeo, matSignTrim);
  bandMid.position.set(0, L.postBaseY + 0.40 * S, 0);
  animGroup.add(bandMid);
  bandGeo.dispose();

  // 3. Main Deep Water Hazard Signboard & Hardware
  const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.022 * S, 2, L.smooth));
  const boardMesh = markNamedPart(makeMesh('sign_main_board', boardGeo, matSignBody));
  boardMesh.position.set(0, L.signCenterY, L.signCenterZ);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW + 0.018 * S, 0.048 * S, L.signD + 0.014 * S, 0.012 * S, 1, 2.6));
  const topTrim = makeMesh('sign_frame_top_trim', trimBandGeo, matSignTrim);
  topTrim.position.set(0, L.signCenterY + L.signH * 0.5 - 0.012 * S, L.signCenterZ);
  animGroup.add(topTrim);
  const botTrim = makeMesh('sign_frame_bot_trim', trimBandGeo, matSignTrim);
  botTrim.position.set(0, L.signCenterY - L.signH * 0.5 + 0.012 * S, L.signCenterZ);
  animGroup.add(botTrim);
  trimBandGeo.dispose();

  const cornerClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.062 * S, L.signD + 0.020 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const clip = makeMesh(`sign_corner_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerClipGeo, matIron);
      clip.position.set(sx * (L.signW * 0.5 - 0.016 * S), L.signCenterY + sy * (L.signH * 0.5 - 0.016 * S), L.signCenterZ);
      animGroup.add(clip);

      const rv = makeMesh(`sign_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matSteel);
      rv.position.set(sx * (L.signW * 0.5 - 0.020 * S), L.signCenterY + sy * (L.signH * 0.5 - 0.020 * S), L.signCenterZ + L.signD * 0.5 + 0.010 * S);
      animGroup.add(rv);
    }
  }
  cornerClipGeo.dispose();

  // Rear C-channel mounting rails & U-bolt saddle clamps (Back-3/4 Polish)
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW * 0.78, 0.056 * S, 0.036 * S, 0.008 * S, 1, 2.8));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.55, 0.064 * S, L.rPost * 2.35, 0.012 * S, 1, 2.8));
  for (const [idx, ry] of [[1, L.signCenterY + L.signH * 0.24], [2, L.signCenterY - L.signH * 0.24]]) {
    const rail = makeMesh(`sign_rear_rail_${idx}`, railGeo, matSteel);
    rail.position.set(0, ry, L.signCenterZ - L.signD * 0.5 - 0.014 * S);
    animGroup.add(rail);

    const clampMesh = makeMesh(`sign_post_clamp_${idx}`, clampGeo, matIron);
    clampMesh.position.set(0, ry, -0.006 * S);
    animGroup.add(clampMesh);

    for (const sx of [-1, 1]) {
      const nut = makeMesh(`sign_clamp_nut_${idx}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
      nut.position.set(sx * L.rPost * 1.05, ry, -L.rPost * 1.18 - 0.008 * S);
      animGroup.add(nut);
    }
  }
  railGeo.dispose(); clampGeo.dispose(); rivetGeo.dispose();

  // Front Hero Hazard Graphic Decal (512x512)
  const matHazardDecal = makeCanvasDecal('mat_deep_water_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);

    // Outer inner-border
    ctx2d.strokeStyle = '#1C2026';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    // Top DANGER red header bar
    ctx2d.fillStyle = pal.headerRed;
    ctx2d.fillRect(30, 30, w - 60, 88);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DANGER', w * 0.5, 76, w - 96);

    // Bold Warning Triangle with Stylized Deep Water Waves & Drop-Off Icon
    const triCx = w * 0.5;
    const triTopY = 142;
    const triBotY = 342;
    const triHalfW = 128;
    ctx2d.beginPath();
    ctx2d.moveTo(triCx, triTopY);
    ctx2d.lineTo(triCx + triHalfW, triBotY);
    ctx2d.lineTo(triCx - triHalfW, triBotY);
    ctx2d.closePath();
    ctx2d.fillStyle = '#FFD23F';
    ctx2d.fill();
    ctx2d.lineJoin = 'round';
    ctx2d.lineWidth = 14;
    ctx2d.strokeStyle = '#1C2026';
    ctx2d.stroke();

    // Stylized Blue Deep Water Waves inside triangle
    ctx2d.fillStyle = '#1464A6';
    ctx2d.beginPath();
    ctx2d.moveTo(triCx - 74, 282);
    ctx2d.quadraticCurveTo(triCx - 38, 260, triCx, 282);
    ctx2d.quadraticCurveTo(triCx + 38, 302, triCx + 74, 282);
    ctx2d.lineTo(triCx + 96, 326);
    ctx2d.lineTo(triCx - 96, 326);
    ctx2d.closePath();
    ctx2d.fill();

    // Second wave crest + hazard exclamation/swimmer silhouette
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(triCx - 64, 302);
    ctx2d.quadraticCurveTo(triCx - 28, 286, triCx, 302);
    ctx2d.quadraticCurveTo(triCx + 28, 316, triCx + 64, 302);
    ctx2d.stroke();

    // Swimmer head + raised warning arm above waves
    ctx2d.fillStyle = '#1C2026';
    ctx2d.beginPath();
    ctx2d.arc(triCx - 12, 240, 14, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#1C2026';
    ctx2d.lineWidth = 11;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(triCx - 36, 266);
    ctx2d.lineTo(triCx + 8, 256);
    ctx2d.lineTo(triCx + 28, 224);
    ctx2d.stroke();

    // Bottom Typography
    ctx2d.fillStyle = '#1C2026';
    ctx2d.font = 'bold 52px sans-serif';
    ctx2d.fillText('DEEP WATER', w * 0.5, 404, w - 84);
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillStyle = pal.headerRed;
    ctx2d.fillText('SHARP DROP-OFF', w * 0.5, 454, w - 84);
  }, { width: 512, height: 512, roughness: 0.36, metalness: 0.08 });

  mountSurfaceDecal('sign_front_hazard_decal', boardMesh, matHazardDecal, [L.signW * 0.86, L.signH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear Municipal Inspection Tag Decal (Back-3/4 detail)
  const matBackTag = makeCanvasDecal('mat_sign_back_tag', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#CFD6DE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#363D47';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#232830';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PORT AUTHORITY', w * 0.5, h * 0.36, w - 24);
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('ZONE-W4 · SEC-09', w * 0.5, h * 0.68, w - 24);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.38 });

  mountSurfaceDecal('sign_rear_asset_tag', boardMesh, matBackTag, [0.24 * S, 0.11 * S], {
    face: '-z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Secondary Depth Sub-Plaque
  const subGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.subW, L.subH, L.subD, 0.014 * S, 2, L.smooth));
  const subMesh = markNamedPart(makeMesh('sign_depth_subplaque', subGeo, matSignTrim));
  subMesh.position.set(0, L.subCenterY, L.subCenterZ);
  animGroup.add(subMesh);
  subGeo.dispose();

  const subClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.4, 0.044 * S, L.rPost * 2.25, 0.010 * S, 1, 2.8));
  const subClamp = makeMesh('sign_subplaque_clamp', subClampGeo, matIron);
  subClamp.position.set(0, L.subCenterY, -0.004 * S);
  animGroup.add(subClamp);
  subClampGeo.dispose();

  const matSubDecal = makeCanvasDecal('mat_depth_sub_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F4C430';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DEPTH > 4.0M · NO SWIMMING', w * 0.5, h * 0.52, w - 40);
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.08 });

  mountSurfaceDecal('sign_subplaque_decal', subMesh, matSubDecal, [L.subW * 0.90, L.subH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Compact Downlight Hood above Sign (guarantees day/night emissive in all presets)
  const hoodY = L.signCenterY + L.signH * 0.5 + 0.048 * S;
  const hoodArm = makeStrutBetween('sign_downlight_arm', [0, hoodY - 0.02 * S, 0], [0, hoodY, L.signCenterZ + 0.14 * S], 0.014 * S, matIron, {
    embed: 0.016 * S, radialSeg: 8, parent: animGroup
  });
  void hoodArm;

  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.046 * S, 0.11 * S, 0.012 * S, 1, 2.5));
  const hoodMesh = markNamedPart(makeMesh('sign_downlight_hood', hoodGeo, matIron));
  hoodMesh.position.set(0, hoodY, L.signCenterZ + 0.14 * S);
  hoodMesh.rotation.x = 0.24;
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const lampBarGeo = makeRoundedBox(0.25 * S, 0.018 * S, 0.045 * S, 0.006 * S, 1, 2.4);
  const lampBar = makeMesh('sign_downlight_bar', lampBarGeo, matDownlight, false);
  lampBar.position.set(0, hoodY - 0.022 * S, L.signCenterZ + 0.135 * S);
  lampBar.rotation.x = 0.24;
  animGroup.add(lampBar);
  lampBarGeo.dispose();

  // 6. Structure Knob A: Top Solar Marine Warning Beacon
  if (hasWarningBeacon) {
    const beaconBaseY = L.postTopY - 0.012 * S;
    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBeacon * 1.15, 0],
      [L.rBeacon * 1.18, 0.045 * S],
      [L.rBeacon * 1.02, 0.072 * S],
      [0, 0.072 * S]
    ], 16));
    const pedMesh = markNamedPart(makeMesh('beacon_pedestal', pedGeo, matIron));
    pedMesh.position.set(0, beaconBaseY, 0);
    animGroup.add(pedMesh);
    pedGeo.dispose();

    const coreGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.56, 0],
      [L.rBeacon * 0.62, 0.06 * S],
      [L.rBeacon * 0.48, 0.13 * S],
      [0, 0.145 * S]
    ], 14);
    const coreMesh = markNamedPart(makeMesh('beacon_core', coreGeo, matBeaconCore, false));
    coreMesh.position.set(0, beaconBaseY + 0.065 * S, 0);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.94, 0],
      [L.rBeacon * 0.96, 0.11 * S],
      [L.rBeacon * 0.78, 0.175 * S],
      [L.rBeacon * 0.42, 0.205 * S],
      [0, 0.215 * S]
    ], 16);
    const domeMesh = markNamedPart(makeMesh('beacon_fresnel_dome', domeGeo, matGlass, false));
    domeMesh.position.set(0, beaconBaseY + 0.068 * S, 0);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.74, 0],
      [L.rBeacon * 0.62, 0.032 * S],
      [0, 0.042 * S]
    ], 14));
    const capMesh = makeMesh('beacon_top_cap', capGeo, matIron);
    capMesh.position.set(0, beaconBaseY + 0.268 * S, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const cx = Math.cos(ang);
      const cz = Math.sin(ang);
      const ribGeo = makeTaperedTube([
        [cx * L.rBeacon * 1.05, beaconBaseY + 0.04 * S, cz * L.rBeacon * 1.05],
        [cx * L.rBeacon * 1.14, beaconBaseY + 0.16 * S, cz * L.rBeacon * 1.14],
        [cx * L.rBeacon * 0.66, beaconBaseY + 0.278 * S, cz * L.rBeacon * 0.66]
      ], 0.0085 * S, 8, 6);
      animGroup.add(makeMesh(`beacon_cage_rib_${i + 1}`, ribGeo, matIron));
      ribGeo.dispose();
    }

    // Rear-angled Solar Collector Panel (Top-Down & Back-3/4 detail)
    const solarPos = [0, L.postTopY - 0.10 * S, -0.20 * S];
    makeStrutBetween('beacon_solar_arm', [0, L.postTopY - 0.14 * S, 0], solarPos, 0.015 * S, matSteel, {
      embed: 0.018 * S, radialSeg: 8, parent: animGroup
    });

    const solarGeo = makeRecessedPanel(0.28 * S, 0.20 * S, 0.032 * S, 0.018 * S, 0.010 * S, 0.006 * S, { upAxis: '+y' });
    const solarMesh = markNamedPart(makeMesh('beacon_solar_panel', solarGeo, matIron));
    solarMesh.position.set(solarPos[0], solarPos[1], solarPos[2]);
    solarMesh.rotation.x = -0.42;
    animGroup.add(solarMesh);
    solarGeo.dispose();

    const matSolarDecal = makeCanvasDecal('mat_solar_cells_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#162844';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6FA2D6';
      ctx2d.lineWidth = 3;
      for (let gx = 1; gx < 4; gx++) {
        ctx2d.beginPath();
        ctx2d.moveTo((w * gx) / 4, 0);
        ctx2d.lineTo((w * gx) / 4, h);
        ctx2d.stroke();
      }
      for (let gy = 1; gy < 3; gy++) {
        ctx2d.beginPath();
        ctx2d.moveTo(0, (h * gy) / 3);
        ctx2d.lineTo(w, (h * gy) / 3);
        ctx2d.stroke();
      }
    }, { width: 256, height: 192, roughness: 0.16, metalness: 0.35, transparent: false });

    mountSurfaceDecal('beacon_solar_cells', solarMesh, matSolarDecal, [0.23 * S, 0.15 * S], {
      face: '+y',
      surfaceOffset: 0.004 * S,
      parent: solarMesh
    });
  }

  // 7. Structure Knob B: Side-Mounted Emergency Lifebuoy Rack (Asymmetric Waterfront Focal Accent)
  if (hasLifeRingRack) {
    const rackX = L.rPost + 0.028 * S;
    const hookTopY = L.buoyMountY + L.rBuoy - L.rBuoyTube * 0.45;
    const buoyCenterX = rackX + 0.11 * S;

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.22 * S, 0.095 * S, 0.008 * S, 1, 2.8));
    const plateMesh = markNamedPart(makeMesh('lifebuoy_rack_plate', plateGeo, matIron));
    plateMesh.position.set(L.rPost + 0.010 * S, hookTopY - 0.02 * S, 0);
    animGroup.add(plateMesh);
    plateGeo.dispose();

    makeStrutBetween('lifebuoy_hook_arm', [L.rPost, hookTopY, 0], [buoyCenterX + 0.045 * S, hookTopY + 0.025 * S, 0], 0.015 * S, matSteel, {
      embed: 0.020 * S, radialSeg: 8, parent: animGroup
    });

    const buoyGeo = new THREE.TorusGeometry(L.rBuoy, L.rBuoyTube, 12, 24);
    const buoyMesh = markNamedPart(makeMesh('emergency_lifebuoy', buoyGeo, matBuoy));
    buoyMesh.position.set(buoyCenterX, L.buoyMountY, 0);
    buoyMesh.rotation.y = Math.PI * 0.5;
    animGroup.add(buoyMesh);
    buoyGeo.dispose();

    const stripGeo = new THREE.TorusGeometry(L.rBuoyTube + 0.004 * S, 0.015 * S, 8, 14);
    for (let bi = 0; bi < 4; bi++) {
      const ang = (bi * Math.PI) / 2;
      const strip = makeMesh(`lifebuoy_band_${bi + 1}`, stripGeo, matBuoyBand);
      strip.position.set(buoyCenterX, L.buoyMountY + Math.cos(ang) * L.rBuoy, Math.sin(ang) * L.rBuoy);
      strip.rotation.x = ang;
      strip.rotation.y = Math.PI * 0.5;
      animGroup.add(strip);
    }
    stripGeo.dispose();

    const ropePts = [];
    for (let ri = 0; ri < 12; ri++) {
      const a = (ri / 12) * Math.PI * 2;
      const rLoop = L.rBuoy + L.rBuoyTube * 0.92;
      ropePts.push([
        buoyCenterX + (ri % 2 === 0 ? 0.018 : -0.018) * S,
        L.buoyMountY + Math.cos(a) * rLoop,
        Math.sin(a) * rLoop
      ]);
    }
    const ropeGeo = makeTaperedTube(ropePts, 0.011 * S, 24, 6, { closed: true });
    animGroup.add(markNamedPart(makeMesh('lifebuoy_rescue_rope', ropeGeo, matRope)));
    ropeGeo.dispose();
  }

  // 8. Sockets & Analytical Colliders
  const topSocketY = hasWarningBeacon ? L.postTopY + 0.30 * S : L.postTopY;
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('side_mount_l', animGroup, [-L.rPost - 0.02 * S, L.buoyMountY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_sign_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([postMesh, boardMesh, subMesh], {
    name: 'col_sign_structure',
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