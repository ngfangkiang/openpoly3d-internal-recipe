// Asset: urban_crosswalk_post | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Urban pedestrian crosswalk signal post with tactile push-button, LED walk/wait display, street blade sign & solar beacon.
export const meta = {
  id: 'urban_crosswalk_post',
  name: 'Urban Crosswalk Post',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'pedestrian_signal', 'interactive_button', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'crosswalk', 'pedestrian', 'traffic', 'signal', 'street', 'signage', 'lamp'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown mount above the post finial or solar beacon for status VFX or civic sensors',
    wall_mount: 'Mid-post mounting collar facing +Z for attaching auxiliary signage or street hardware'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'municipal_yellow',
      options: ['municipal_yellow', 'metro_graphite', 'civic_steel']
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
    hasStreetSign: {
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
      label: 'Civic Crosswalk Post',
      values: { colorway: 'municipal_yellow', accentColor: '', postHeight: 2.85, hasSolarBeacon: true, hasStreetSign: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sidewalk Post',
      values: { colorway: 'civic_steel', accentColor: '', postHeight: 2.40, hasSolarBeacon: false, hasStreetSign: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Avenue Solar Signal',
      values: { colorway: 'metro_graphite', accentColor: '', postHeight: 3.45, hasSolarBeacon: true, hasStreetSign: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Beacon Crossing',
      values: { colorway: 'metro_graphite', accentColor: '#00E5FF', postHeight: 3.00, hasSolarBeacon: true, hasStreetSign: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Beacon-Only Crossing',
      values: { colorway: 'municipal_yellow', accentColor: '#FF9E2C', postHeight: 2.70, hasSolarBeacon: true, hasStreetSign: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'urban_street_lamp',
    'sidewalk_fire_hydrant',
    'city_parking_meter',
    'street_corner_trash_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['municipal_yellow', 'metro_graphite', 'civic_steel'], 'municipal_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.40, 3.60, 2.85);
  const hasSolarBeacon = options.hasSolarBeacon !== undefined ? Boolean(options.hasSolarBeacon) : true;
  const hasStreetSign = options.hasStreetSign !== undefined ? Boolean(options.hasStreetSign) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasSolarBeacon, hasStreetSign, nightMode, scale: scaleVal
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
    municipal_yellow: { body: '#E6B422', trim: '#2E343D', iron: '#3A414A', stone: '#8A919B', signBg: '#1E6B4B', accent: '#FF9E2C', walkLed: '#34E89E' },
    metro_graphite:   { body: '#3B424D', trim: '#D9A726', iron: '#2A3038', stone: '#7C838E', signBg: '#23599A', accent: '#00E5FF', walkLed: '#00E5FF' },
    civic_steel:      { body: '#9BA6B2', trim: '#343B45', iron: '#434C58', stone: '#949AA3', signBg: '#246A4D', accent: '#FF9E2C', walkLed: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.municipal_yellow;
  const beaconHex = resolveHex(accentColor, pal.accent);
  const walkHex = resolveHex(accentColor, pal.walkLed);
  const sm = roleProfile.smoothness || 2.35;

  const S = scaleVal;
  const totalH = postHeight * S;
  const plinthW = 0.44 * S;
  const plinthH = 0.085 * S;
  const baseCollarH = 0.34 * S;
  const rBase = 0.145 * S;
  const rPost = 0.062 * S;
  const rPostTop = 0.054 * S;
  const postStartY = plinthH + baseCollarH - 0.02 * S;
  const postTopY = totalH - (hasSolarBeacon ? 0.36 * S : 0.12 * S);
  const btnY = Math.min(1.06 * S, postTopY - 0.85 * S);
  const btnW = 0.145 * S;
  const btnH = 0.235 * S;
  const btnD = 0.095 * S;
  const btnZ = rPost + btnD * 0.5 + 0.022 * S;
  const sigW = 0.34 * S;
  const sigH = 0.54 * S;
  const sigD = 0.21 * S;
  const sigY = postTopY - 0.34 * S;
  const sigZ = rPost + sigD * 0.5 + 0.048 * S;
  const signY = Math.max(btnY + 0.55 * S, sigY - sigH * 0.5 - 0.24 * S);
  const beaconBaseY = postTopY + 0.03 * S;
  const rBeacon = 0.088 * S;
  const beaconH = 0.185 * S;

  const L = strictLayout({
    S, totalH, plinthW, plinthH, baseCollarH, rBase, rPost, rPostTop,
    postStartY, postTopY, btnY, btnW, btnH, btnD, btnZ,
    sigW, sigH, sigD, sigY, sigZ, signY, beaconBaseY, rBeacon, beaconH
  });

  const matStone = makeMat('mat_post_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matBody = makeMat('mat_post_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08, microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_post_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.16
  });
  const matIron = makeMat('mat_post_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matChrome = makeMat('mat_post_chrome', 'metal_hardware', {
    color: '#C8D2DC', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_signal_glass', 'glass_clear', {
    color: '#A8D8F0', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false
  });
  const matBeaconGlass = makeMat('mat_beacon_dome', 'glass_clear', {
    color: beaconHex, roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.24,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBtnRing = makeMat('mat_button_ring', 'emissive_core', {
    color: walkHex, roughness: 0.16, metalness: 0.12,
    emissive: walkHex, emissiveIntensity: nightMode ? 1.30 : 0.22,
    dayEmissive: walkHex, dayEmissiveIntensity: 0.22,
    nightEmissive: walkHex, nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });

  const matSignalFace = makeCanvasDecal('mat_signal_face_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#14181F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A313D';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1D222B';
    ctx2d.fillRect(20, 22, w - 40, h * 0.42);
    ctx2d.fillRect(20, h * 0.50, w - 40, h * 0.44);

    // Top WAIT hand indicator (dim warm orange/red)
    ctx2d.fillStyle = '#FF5A36';
    ctx2d.beginPath();
    ctx2d.roundRect(w * 0.36, h * 0.17, w * 0.28, h * 0.16, 12);
    ctx2d.fill();
    for (let f = 0; f < 4; f++) {
      ctx2d.beginPath();
      ctx2d.roundRect(w * (0.37 + f * 0.07), h * 0.08, w * 0.05, h * 0.11, 6);
      ctx2d.fill();
    }
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('12', w * 0.5, h * 0.41, w - 56);

    // Bottom WALK pedestrian silhouette
    ctx2d.fillStyle = walkHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.50, h * 0.58, 18, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = walkHex;
    ctx2d.lineWidth = 14;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.50, h * 0.64);
    ctx2d.lineTo(w * 0.48, h * 0.77);
    ctx2d.moveTo(w * 0.49, h * 0.67);
    ctx2d.lineTo(w * 0.36, h * 0.74);
    ctx2d.moveTo(w * 0.49, h * 0.67);
    ctx2d.lineTo(w * 0.63, h * 0.73);
    ctx2d.moveTo(w * 0.48, h * 0.77);
    ctx2d.lineTo(w * 0.37, h * 0.89);
    ctx2d.moveTo(w * 0.48, h * 0.77);
    ctx2d.lineTo(w * 0.61, h * 0.89);
    ctx2d.stroke();
  }, {
    width: 256, height: 384, roughness: 0.26, metalness: 0.08,
    transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.25,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.25,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.municipal_yellow;
    const bHex = rHex(applied.accentColor, p.accent);
    const wHex = rHex(applied.accentColor, p.walkLed);
    if (matByName.mat_post_stone) matByName.mat_post_stone.color.set(p.stone);
    if (matByName.mat_post_body) matByName.mat_post_body.color.set(p.body);
    if (matByName.mat_post_trim) matByName.mat_post_trim.color.set(p.trim);
    if (matByName.mat_post_iron) matByName.mat_post_iron.color.set(p.iron);
    if (matByName.mat_beacon_dome) matByName.mat_beacon_dome.color.set(bHex);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.24);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.45);
    }
    if (matByName.mat_button_ring) {
      matByName.mat_button_ring.color.set(wHex);
      setDayEmissive(matByName.mat_button_ring, wHex, 0.22);
      setNightEmissive(matByName.mat_button_ring, wHex, 1.30);
    }
    if (matByName.mat_signal_face_decal) {
      setDayEmissive(matByName.mat_signal_face_decal, '#FFFFFF', 0.25);
      setNightEmissive(matByName.mat_signal_face_decal, '#FFFFFF', 0.95);
    }
  });

  // 1. Concrete curb plinth + cast-iron anchor base + rear access hatch
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.022 * S, 2, sm, 0.94));
  const plinthMesh = markNamedPart(makeMesh('post_curb_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const baseProfile = [
    [0, 0],
    [L.rBase, 0],
    [L.rBase, 0.042 * S],
    [L.rBase * 0.86, 0.068 * S],
    [L.rBase * 0.78, 0.14 * S],
    [L.rBase * 0.70, 0.25 * S],
    [L.rBase * 0.76, 0.28 * S],
    [L.rPost * 1.18, L.baseCollarH],
    [0, L.baseCollarH]
  ];
  const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile(baseProfile, 16));
  const baseMesh = markNamedPart(makeMesh('post_iron_pedestal', baseGeo, matIron));
  baseMesh.position.set(0, L.plinthH - 0.008 * S, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.020 * S, 0.008 * S], [0.014 * S, 0.008 * S], [0.014 * S, 0.024 * S], [0, 0.024 * S]
  ], 6));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const bolt = makeMesh(`post_anchor_bolt_${i + 1}`, boltGeo, matChrome);
    bolt.position.set(Math.cos(ang) * L.rBase * 0.84, L.plinthH + 0.032 * S, Math.sin(ang) * L.rBase * 0.84);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.145 * S, 0.026 * S, 0.008 * S, 1, 2.5));
  const hatchMesh = markNamedPart(makeMesh('post_access_hatch', hatchGeo, matTrim));
  hatchMesh.position.set(0, L.plinthH + 0.155 * S, -L.rBase * 0.74);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  // 2. Main vertical signal column, hazard band & rear conduit pipe
  const shaftH = L.postTopY - L.postStartY;
  const shaftGeo = makeLatheProfile([
    [0, 0],
    [L.rPost, 0],
    [L.rPost, shaftH * 0.45],
    [L.rPost * 1.16, shaftH * 0.465],
    [L.rPost * 1.16, shaftH * 0.495],
    [L.rPost * 0.96, shaftH * 0.51],
    [L.rPostTop, shaftH],
    [0, shaftH]
  ], 18);
  const shaftMesh = markNamedPart(makeMesh('post_main_column', shaftGeo, matBody));
  shaftMesh.position.set(0, L.postStartY, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const bandH = 0.24 * S;
  const bandGeo = makeLatheProfile([
    [0, 0], [L.rPost + 0.008 * S, 0], [L.rPost + 0.008 * S, bandH], [0, bandH]
  ], 18);
  const bandMesh = markNamedPart(makeMesh('post_hazard_collar', bandGeo, matTrim));
  bandMesh.position.set(0, L.plinthH + L.baseCollarH + 0.18 * S, 0);
  animGroup.add(bandMesh);
  bandGeo.dispose();

  const conduitPts = [
    [0, L.plinthH + 0.20 * S, -L.rPost * 0.65],
    [0, L.plinthH + 0.34 * S, -(L.rPost + 0.022 * S)],
    [0, L.sigY - 0.12 * S, -(L.rPost + 0.022 * S)],
    [0, L.sigY - 0.04 * S, -L.rPost * 0.40]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.015 * S, 16, 10, { capEnds: true });
  const conduitMesh = markNamedPart(makeMesh('post_rear_conduit', conduitGeo, matIron));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.026 * S, 0.056 * S, 0.006 * S, 1, 2.5));
  for (const [cIdx, cy] of [[1, L.btnY], [2, L.sigY - 0.55 * S]]) {
    const clampMesh = makeMesh(`post_conduit_clamp_${cIdx}`, clampGeo, matTrim);
    clampMesh.position.set(0, cy, -(L.rPost + 0.008 * S));
    animGroup.add(clampMesh);
  }
  clampGeo.dispose();

  // 3. Pedestrian tactile push-button unit (+Z front)
  const btnMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.btnW * 0.72, L.btnH * 0.78, 0.068 * S, 0.008 * S, 1, 2.4));
  const btnMount = makeMesh('pushbutton_saddle', btnMountGeo, matIron);
  btnMount.position.set(0, L.btnY, L.rPost + 0.006 * S);
  animGroup.add(btnMount);
  btnMountGeo.dispose();

  const btnBoxGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.btnW, L.btnH, L.btnD, 0.018 * S, 0.022 * S, 0.010 * S, { upAxis: '+z' }));
  const btnBox = markNamedPart(makeMesh('pushbutton_housing', btnBoxGeo, matBody));
  btnBox.position.set(0, L.btnY, L.btnZ);
  animGroup.add(btnBox);
  btnBoxGeo.dispose();

  const pushBtnGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, 0.014 * S], [0.030 * S, 0.024 * S], [0.018 * S, 0.029 * S], [0, 0.031 * S]
  ], 14));
  const pushBtn = markNamedPart(makeMesh('pushbutton_plunger', pushBtnGeo, matChrome));
  pushBtn.rotation.x = Math.PI * 0.5;
  pushBtn.position.set(0, L.btnY - 0.044 * S, L.btnZ + L.btnD * 0.5 - 0.016 * S);
  animGroup.add(pushBtn);
  pushBtnGeo.dispose();

  const btnRingGeo = new THREE.TorusGeometry(0.042 * S, 0.007 * S, 8, 18);
  const btnRing = markNamedPart(makeMesh('pushbutton_led_ring', btnRingGeo, matBtnRing, false));
  btnRing.position.set(0, L.btnY - 0.044 * S, L.btnZ + L.btnD * 0.5 - 0.010 * S);
  animGroup.add(btnRing);
  btnRingGeo.dispose();

  const matBtnPlate = makeCanvasDecal('mat_pushbutton_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5F2E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#232830';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1E242C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PUSH', w * 0.5, 42, w - 28);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('TO CROSS', w * 0.5, 68, w - 28);
    ctx2d.fillStyle = '#E6A117';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.24, 96);
    ctx2d.lineTo(w * 0.62, 96);
    ctx2d.lineTo(w * 0.62, 84);
    ctx2d.lineTo(w * 0.80, 102);
    ctx2d.lineTo(w * 0.62, 120);
    ctx2d.lineTo(w * 0.62, 108);
    ctx2d.lineTo(w * 0.24, 108);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 192, height: 144, roughness: 0.42, metalness: 0.05 });

  mountSurfaceDecal('pushbutton_instruction_decal', btnBox, matBtnPlate, [L.btnW * 0.72, L.btnH * 0.34], {
    face: '+z',
    offsetUV: [0, 0.052 * S],
    insideRecess: true,
    recessDepth: 0.018 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Main pedestrian signal head (cantilevered +Z with recessed LED face, glass & sun-visor hood)
  for (const [bIdx, by] of [[1, L.sigY + L.sigH * 0.28], [2, L.sigY - L.sigH * 0.28]]) {
    makeStrutBetween(
      `signal_bracket_${bIdx}`,
      [0, by, 0],
      [0, by, L.sigZ - L.sigD * 0.35],
      [0.022 * S, 0.020 * S],
      matIron,
      { embed: 0.020 * S, radialSeg: 10, parent: animGroup }
    );
  }

  const sigBodyGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.sigW, L.sigH, L.sigD, 0.032 * S, 0.038 * S, 0.016 * S, { upAxis: '+z' }));
  const sigBody = markNamedPart(makeMesh('signal_head_housing', sigBodyGeo, matBody));
  sigBody.position.set(0, L.sigY, L.sigZ);
  animGroup.add(sigBody);
  sigBodyGeo.dispose();

  const sigRearGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sigW * 0.78, L.sigH * 0.76, 0.032 * S, 0.010 * S, 1, 2.4));
  const sigRear = markNamedPart(makeMesh('signal_rear_panel', sigRearGeo, matTrim));
  sigRear.position.set(0, L.sigY, L.sigZ - L.sigD * 0.5 - 0.008 * S);
  animGroup.add(sigRear);
  sigRearGeo.dispose();

  const sigFaceW = L.sigW - 0.078 * S;
  const sigFaceH = L.sigH - 0.078 * S;
  mountSurfaceDecal('signal_led_display', sigBody, matSignalFace, [sigFaceW, sigFaceH], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.034 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const sigGlassGeo = makeRoundedBox(sigFaceW, sigFaceH, 0.010 * S, 0.004 * S, 1, 2.2);
  const sigGlass = markNamedPart(makeMesh('signal_front_glass', sigGlassGeo, matGlass, false));
  sigGlass.position.set(0, L.sigY, L.sigZ + L.sigD * 0.5 - 0.012 * S);
  animGroup.add(sigGlass);
  sigGlassGeo.dispose();

  // Sun-visor hood projecting forward over the top and sides of the signal face
  const visorD = 0.145 * S;
  const visorThick = 0.018 * S;
  const visorTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sigW - 0.016 * S, visorThick, visorD, 0.006 * S, 1, 2.4));
  const visorTop = markNamedPart(makeMesh('signal_visor_top', visorTopGeo, matTrim));
  visorTop.position.set(0, L.sigY + L.sigH * 0.5 - visorThick * 0.5, L.sigZ + L.sigD * 0.5 + visorD * 0.5 - 0.014 * S);
  animGroup.add(visorTop);
  visorTopGeo.dispose();

  const visorSidePts = [
    [0, 0],
    [visorD, 0],
    [visorD * 0.65, -L.sigH * 0.42],
    [0, -L.sigH * 0.56]
  ];
  const visorSideGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(visorSidePts, visorThick, 0.004 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
    const sideVisor = makeMesh(`signal_visor_${sTag}`, visorSideGeo, matTrim);
    sideVisor.position.set(
      sx * (L.sigW * 0.5 - visorThick * 0.5 - 0.008 * S),
      L.sigY + L.sigH * 0.5 - visorThick * 0.6,
      L.sigZ + L.sigD * 0.5 - 0.014 * S
    );
    animGroup.add(sideVisor);
  }
  visorSideGeo.dispose();

  // 5. Optional Street Blade Sign & Pedestrian Warning Diamond (hasStreetSign)
  if (hasStreetSign) {
    const signCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rPost + 0.022 * S, 0], [L.rPost + 0.022 * S, 0.095 * S], [0, 0.095 * S]
    ], 14));
    const signCollar = markNamedPart(makeMesh('street_sign_collar', signCollarGeo, matIron));
    signCollar.position.set(0, L.signY - 0.048 * S, 0);
    animGroup.add(signCollar);
    signCollarGeo.dispose();

    const bladeW = 0.56 * S;
    const bladeH = 0.165 * S;
    const bladeD = 0.028 * S;
    const bladeCenterX = L.rPost + bladeW * 0.5 + 0.045 * S;

    makeStrutBetween(
      'street_sign_arm',
      [0, L.signY, 0],
      [bladeCenterX - bladeW * 0.32, L.signY, 0],
      0.018 * S,
      matIron,
      { embed: 0.020 * S, radialSeg: 10, parent: animGroup }
    );

    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(bladeW, bladeH, bladeD, 0.008 * S, 1, 2.4));
    const bladeMesh = markNamedPart(makeMesh('street_sign_blade', bladeGeo, matTrim));
    bladeMesh.position.set(bladeCenterX, L.signY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const matBladeDecal = makeCanvasDecal('mat_street_blade_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.signBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#F7F9FC';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CROSSWALK', w * 0.5, h * 0.52, w - 44);
    }, { width: 384, height: 112, roughness: 0.36, metalness: 0.06 });

    mountSurfaceDecal('street_blade_front_decal', bladeMesh, matBladeDecal, [bladeW * 0.90, bladeH * 0.80], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('street_blade_back_decal', bladeMesh, matBladeDecal, [bladeW * 0.90, bladeH * 0.80], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Opposite-side diamond crossing warning plaque (-X)
    const warnSize = 0.22 * S;
    const warnCenterX = -(L.rPost + warnSize * 0.52 + 0.042 * S);
    makeStrutBetween(
      'warning_sign_arm',
      [0, L.signY, 0],
      [warnCenterX + warnSize * 0.25, L.signY, 0],
      0.016 * S,
      matIron,
      { embed: 0.020 * S, radialSeg: 10, parent: animGroup }
    );
    const diamondPts = [
      [0, warnSize * 0.56],
      [warnSize * 0.56, 0],
      [0, -warnSize * 0.56],
      [-warnSize * 0.56, 0]
    ];
    const diamondGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(diamondPts, 0.024 * S, 0.005 * S, {
      axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 1
    }));
    const diamondMesh = markNamedPart(makeMesh('crossing_warning_diamond', diamondGeo, matBody));
    diamondMesh.position.set(warnCenterX, L.signY, 0);
    animGroup.add(diamondMesh);
    diamondGeo.dispose();

    const matWarnDecal = makeCanvasDecal('mat_crossing_warn_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F2C12E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#1C2026';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#1C2026';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.52, h * 0.26, 12, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#1C2026';
      ctx2d.lineWidth = 10;
      ctx2d.lineCap = 'round';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.50, h * 0.36);
      ctx2d.lineTo(w * 0.48, h * 0.58);
      ctx2d.lineTo(w * 0.36, h * 0.78);
      ctx2d.moveTo(w * 0.48, h * 0.58);
      ctx2d.lineTo(w * 0.62, h * 0.78);
      ctx2d.moveTo(w * 0.49, h * 0.42);
      ctx2d.lineTo(w * 0.64, h * 0.52);
      ctx2d.stroke();
    }, { width: 128, height: 128, roughness: 0.38, metalness: 0.05 });

    mountSurfaceDecal('crossing_warn_front_decal', diamondMesh, matWarnDecal, [warnSize * 0.56, warnSize * 0.56], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 6. Top crown finial + Optional Solar Panel & Rotating Beacon Core (hasSolarBeacon)
  let topSocketY = L.postTopY + 0.10 * S;
  if (hasSolarBeacon) {
    const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rPostTop * 1.38, 0], [L.rPostTop * 1.52, 0.035 * S], [L.rBeacon * 1.08, 0.055 * S], [0, 0.055 * S]
    ], 16));
    const crownMesh = markNamedPart(makeMesh('beacon_crown_base', crownGeo, matIron));
    crownMesh.position.set(0, L.postTopY - 0.015 * S, 0);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_core', animGroup, [0, L.beaconBaseY + L.beaconH * 0.45, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 16, spinAxis: 'y' }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.055 * S], [0.036 * S, -0.055 * S], [0.044 * S, 0], [0.034 * S, 0.055 * S], [0, 0.068 * S]
    ], 10));
    const coreMesh = makeMesh('beacon_led_emitter', coreGeo, matBeaconCore, false);
    beaconPivot.add(coreMesh);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon, 0],
      [L.rBeacon * 0.96, L.beaconH * 0.58],
      [L.rBeacon * 0.72, L.beaconH * 0.86],
      [L.rBeacon * 0.34, L.beaconH * 0.97],
      [0, L.beaconH]
    ], 18);
    const domeMesh = markNamedPart(makeMesh('beacon_glass_dome', domeGeo, matBeaconGlass, false));
    domeMesh.position.set(0, L.beaconBaseY, 0);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const capRingGeo = new THREE.TorusGeometry(L.rBeacon * 1.03, 0.008 * S, 8, 18);
    const capRing = makeMesh('beacon_guard_ring', capRingGeo, matTrim);
    capRing.rotation.x = Math.PI * 0.5;
    capRing.position.set(0, L.beaconBaseY + L.beaconH * 0.48, 0);
    animGroup.add(capRing);
    capRingGeo.dispose();

    // Tilted solar panel cantilevered aft (-Z)
    const solarCenterY = L.postTopY + 0.14 * S;
    const solarCenterZ = -0.22 * S;
    makeStrutBetween(
      'solar_mount_strut',
      [0, L.postTopY - 0.04 * S, -L.rPostTop * 0.5],
      [0, solarCenterY - 0.02 * S, solarCenterZ + 0.02 * S],
      0.018 * S,
      matIron,
      { embed: 0.020 * S, radialSeg: 10, parent: animGroup }
    );

    const solarGroup = makeOffsetGroup(animGroup, 'solar_panel_tilt', {
      rot: [-0.42, 0, 0],
      pos: [0, solarCenterY, solarCenterZ]
    });
    const solarW = 0.34 * S;
    const solarD = 0.24 * S;
    const solarH = 0.028 * S;
    const solarFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(solarW, solarH, solarD, 0.018 * S, 0.010 * S, 0.006 * S, { upAxis: '+y' }));
    const solarFrame = markNamedPart(makeMesh('solar_panel_frame', solarFrameGeo, matIron));
    solarGroup.add(solarFrame);
    solarFrameGeo.dispose();

    const matSolarCells = makeCanvasDecal('mat_solar_cells_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#183254';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6AA3D6';
      ctx2d.lineWidth = 4;
      for (let c = 1; c < 4; c++) {
        ctx2d.beginPath();
        ctx2d.moveTo((w * c) / 4, 0);
        ctx2d.lineTo((w * c) / 4, h);
        ctx2d.stroke();
      }
      for (let r = 1; r < 3; r++) {
        ctx2d.beginPath();
        ctx2d.moveTo(0, (h * r) / 3);
        ctx2d.lineTo(w, (h * r) / 3);
        ctx2d.stroke();
      }
    }, { width: 256, height: 192, roughness: 0.18, metalness: 0.38, transparent: false });

    mountSurfaceDecal('solar_panel_cells', solarFrame, matSolarCells, [solarW - 0.044 * S, solarD - 0.044 * S], {
      face: '+y',
      insideRecess: true,
      recessDepth: 0.008 * S,
      surfaceOffset: 0.0045 * S,
      parent: solarGroup
    });

    topSocketY = L.beaconBaseY + L.beaconH + 0.01 * S;
  } else {
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rPostTop * 1.32, 0],
      [L.rPostTop * 1.36, 0.032 * S],
      [L.rPostTop * 0.88, 0.068 * S],
      [L.rPostTop * 0.44, 0.095 * S],
      [0, 0.105 * S]
    ], 16));
    const finialMesh = markNamedPart(makeMesh('post_top_finial', finialGeo, matIron));
    finialMesh.position.set(0, L.postTopY - 0.01 * S, 0);
    animGroup.add(finialMesh);
    finialGeo.dispose();
    topSocketY = L.postTopY + 0.098 * S;
  }

  // Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.btnY + 0.34 * S, L.rPost + 0.01 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, baseMesh], {
    name: 'col_post_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(shaftMesh, {
    name: 'col_post_column',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([sigBody, visorTop], {
    name: 'col_signal_head',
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