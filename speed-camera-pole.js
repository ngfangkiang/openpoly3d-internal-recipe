// Asset: speed_camera_pole | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'speed_camera_pole',
  name: 'Speed Camera Pole',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'roadside_signage', 'emissive_beacon', 'customizable_colorway'],
  sceneTags: ['city', 'traffic', 'roadside', 'camera', 'signage', 'pole', 'enforcement'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_flash: 'Front optical strobe window for camera flash VFX bursts',
    top_stack: 'Top crown anchor for optional beacons, antennas, or status VFX',
    sign_mount: 'Mid-mast front bracket for secondary traffic signage or sensors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'euro_yellow',
      options: ['euro_yellow', 'civic_slate', 'highway_orange']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.6,
      max: 4.0,
      step: 0.2
    },
    hasSolarPanel: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWarningSign: {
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
      label: 'Euro Yellow Speed Cam',
      values: { colorway: 'euro_yellow', accentColor: '', poleHeight: 3.2, hasSolarPanel: true, hasWarningSign: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Urban Pole',
      values: { colorway: 'civic_slate', accentColor: '', poleHeight: 2.6, hasSolarPanel: false, hasWarningSign: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Expressway Tall Mast',
      values: { colorway: 'highway_orange', accentColor: '', poleHeight: 4.0, hasSolarPanel: true, hasWarningSign: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Active Enforcement',
      values: { colorway: 'euro_yellow', accentColor: '#FF9E2C', poleHeight: 3.4, hasSolarPanel: true, hasWarningSign: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Grid-Powered Sign Pole',
      values: { colorway: 'civic_slate', accentColor: '#00E5FF', poleHeight: 3.0, hasSolarPanel: false, hasWarningSign: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'traffic_light_pole',
    'digital_speed_sign',
    'roadside_radar_trailer',
    'street_lamp_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['euro_yellow', 'civic_slate', 'highway_orange'], 'euro_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.6, 4.0, 3.2);
  const hasSolarPanel = options.hasSolarPanel !== undefined ? Boolean(options.hasSolarPanel) : true;
  const hasWarningSign = options.hasWarningSign !== undefined ? Boolean(options.hasWarningSign) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, hasSolarPanel, hasWarningSign, nightMode, scale: scaleVal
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
    euro_yellow: {
      housing: '#F2B824',
      pole: '#4A5462',
      iron: '#2E343D',
      concrete: '#8D959F',
      trim: '#B8C4D0',
      flash: '#FF9E2C',
      status: '#00E5FF',
      stripe: '#232830'
    },
    civic_slate: {
      housing: '#505B6A',
      pole: '#96A3B2',
      iron: '#2C323B',
      concrete: '#9CA4AE',
      trim: '#D0D8E2',
      flash: '#00E5FF',
      status: '#3FB950',
      stripe: '#F2B824'
    },
    highway_orange: {
      housing: '#E66328',
      pole: '#39404A',
      iron: '#262B33',
      concrete: '#7F8791',
      trim: '#C2CCD6',
      flash: '#FF9E2C',
      status: '#FF3B6B',
      stripe: '#FFF6E5'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.euro_yellow;
  const flashHex = resolveHex(accentColor, pal.flash);
  const statusHex = resolveHex(accentColor, pal.status);

  const S = scaleVal;
  const smooth = clamp(roleProfile?.smoothness, 2.2, 2.6, 2.4);
  const plinthW = 0.56 * S;
  const plinthH = 0.24 * S;
  const plinthD = 0.56 * S;
  const flangeW = 0.36 * S;
  const flangeH = 0.036 * S;
  const poleH = poleHeight * S;
  const poleBaseY = plinthH + flangeH - 0.012 * S;
  const poleTopY = poleBaseY + poleH;
  const rPoleBot = 0.088 * S;
  const rPoleTop = 0.064 * S;

  const camW = 0.44 * S;
  const camH = 0.56 * S;
  const camD = 0.40 * S;
  const camMountY = poleTopY - 0.52 * S;
  const camCenterZ = rPoleTop + 0.14 * S + camD * 0.5;

  const boxW = 0.22 * S;
  const boxH = 0.36 * S;
  const boxD = 0.26 * S;
  const boxY = Math.min(1.25 * S, poleBaseY + poleH * 0.36);

  const signW = 0.50 * S;
  const signH = 0.60 * S;
  const signD = 0.026 * S;
  const signY = poleBaseY + poleH * 0.56;

  const solarW = 0.68 * S;
  const solarD = 0.48 * S;
  const solarH = 0.044 * S;

  const L = strictLayout({
    S, smooth, plinthW, plinthH, plinthD, flangeW, flangeH,
    poleH, poleBaseY, poleTopY, rPoleBot, rPoleTop,
    camW, camH, camD, camMountY, camCenterZ,
    boxW, boxH, boxD, boxY,
    signW, signH, signD, signY,
    solarW, solarD, solarH,
    hasSolarPanel, hasWarningSign
  });

  const matConcrete = makeMat('mat_cam_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matHousing = makeMat('mat_cam_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.40, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines'
  });
  const matPole = makeMat('mat_cam_pole', 'secondary_trim', {
    color: pal.pole, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matIron = makeMat('mat_cam_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matTrim = makeMat('mat_cam_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_cam_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_cam_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matFlash = makeMat('mat_cam_flash_core', 'emissive_core', {
    color: flashHex, roughness: 0.14, metalness: 0.10,
    emissive: flashHex, emissiveIntensity: nightMode ? 1.55 : 0.12,
    dayEmissive: flashHex, dayEmissiveIntensity: 0.12,
    nightEmissive: flashHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matStatus = makeMat('mat_cam_status_led', 'emissive_core', {
    color: statusHex, roughness: 0.12, metalness: 0.10,
    emissive: statusHex, emissiveIntensity: nightMode ? 1.40 : 0.24,
    dayEmissive: statusHex, dayEmissiveIntensity: 0.24,
    nightEmissive: statusHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.euro_yellow;
    const fHex = rHex(applied.accentColor, p.flash);
    const sHex = rHex(applied.accentColor, p.status);
    if (matByName.mat_cam_concrete) matByName.mat_cam_concrete.color.set(p.concrete);
    if (matByName.mat_cam_housing) matByName.mat_cam_housing.color.set(p.housing);
    if (matByName.mat_cam_pole) matByName.mat_cam_pole.color.set(p.pole);
    if (matByName.mat_cam_iron) matByName.mat_cam_iron.color.set(p.iron);
    if (matByName.mat_cam_trim) matByName.mat_cam_trim.color.set(p.trim);
    if (matByName.mat_cam_flash_core) {
      matByName.mat_cam_flash_core.color.set(fHex);
      setDayEmissive(matByName.mat_cam_flash_core, fHex, 0.12);
      setNightEmissive(matByName.mat_cam_flash_core, fHex, 1.55);
    }
    if (matByName.mat_cam_status_led) {
      matByName.mat_cam_status_led.color.set(sHex);
      setDayEmissive(matByName.mat_cam_status_led, sHex, 0.24);
      setNightEmissive(matByName.mat_cam_status_led, sHex, 1.40);
    }
  });

  // 1. Concrete Plinth, Steel Flange, Anchor Bolts & Reinforcement Gussets
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 2, L.smooth, 0.88));
  const plinthMesh = markNamedPart(makeMesh('concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flangeW, L.flangeH, L.flangeW, 0.014 * S, 2, 2.5));
  const flangeMesh = markNamedPart(makeMesh('base_flange_plate', flangeGeo, matIron));
  flangeMesh.position.set(0, L.plinthH + L.flangeH * 0.5 - 0.008 * S, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const rBolt = 0.018 * S;
  const boltGeo = makeLatheProfile([
    [0, 0], [rBolt * 1.35, 0], [rBolt * 1.35, 0.010 * S],
    [rBolt, 0.012 * S], [rBolt, 0.034 * S], [rBolt * 0.65, 0.042 * S], [0, 0.042 * S]
  ], 6);
  const boltOff = L.flangeW * 0.37;
  for (const [bi, bx, bz] of [[1, boltOff, boltOff], [2, -boltOff, boltOff], [3, boltOff, -boltOff], [4, -boltOff, -boltOff]]) {
    const bolt = makeMesh(`anchor_bolt_${bi}`, boltGeo, matTrim);
    bolt.position.set(bx, L.plinthH + L.flangeH - 0.012 * S, bz);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const gussetPts = [
    [0, 0], [0.095 * S, 0], [0.095 * S, 0.022 * S], [0.018 * S, 0.16 * S], [0, 0.16 * S]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.020 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  for (let gi = 0; gi < 4; gi++) {
    const ang = gi * (Math.PI * 0.5);
    const gMesh = makeMesh(`base_gusset_${gi + 1}`, gussetGeo, matIron);
    const rAnchor = L.rPoleBot - 0.016 * S;
    gMesh.position.set(Math.cos(ang) * rAnchor, L.plinthH + L.flangeH - 0.014 * S, Math.sin(ang) * rAnchor);
    gMesh.rotation.y = -ang;
    animGroup.add(gMesh);
  }
  gussetGeo.dispose();

  // 2. Main Tapered Mast Pole, Splice Collars & Eye-Level Reflective Warning Band
  const poleProfile = [
    [0, 0],
    [L.rPoleBot * 1.08, 0],
    [L.rPoleBot * 1.08, 0.05 * S],
    [L.rPoleBot, 0.08 * S],
    [L.rPoleBot * 0.90, L.poleH * 0.45],
    [L.rPoleTop, L.poleH - 0.04 * S],
    [L.rPoleTop * 1.12, L.poleH - 0.02 * S],
    [L.rPoleTop * 1.12, L.poleH],
    [0, L.poleH]
  ];
  const poleGeo = makeLatheProfile(poleProfile, 16);
  const poleMesh = markNamedPart(makeMesh('main_pole_shaft', poleGeo, matPole));
  poleMesh.position.set(0, L.poleBaseY, 0);
  animGroup.add(poleMesh);
  poleGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [L.rPoleBot * 1.18, 0], [L.rPoleBot * 1.24, 0.014 * S],
    [L.rPoleBot * 1.24, 0.056 * S], [L.rPoleBot * 1.18, 0.070 * S], [0, 0.070 * S]
  ], 16);
  for (const [ci, frac] of [[1, 0.32], [2, 0.72]]) {
    const collar = makeMesh(`pole_splice_collar_${ci}`, collarGeo, matIron);
    const scaleR = 1.0 - frac * 0.22;
    collar.scale.set(scaleR, 1, scaleR);
    collar.position.set(0, L.poleBaseY + L.poleH * frac, 0);
    animGroup.add(collar);
  }
  collarGeo.dispose();

  const stripeRingGeo = makeLatheProfile([
    [0, 0], [L.rPoleBot * 1.09, 0], [L.rPoleBot * 1.11, 0.010 * S],
    [L.rPoleBot * 1.11, 0.075 * S], [L.rPoleBot * 1.09, 0.085 * S], [0, 0.085 * S]
  ], 16);
  for (const [si, sy, sMat] of [
    [1, L.poleBaseY + 0.66 * S, matHousing],
    [2, L.poleBaseY + 0.75 * S, matIron],
    [3, L.poleBaseY + 0.84 * S, matHousing]
  ]) {
    const sRing = makeMesh(`pole_hazard_band_${si}`, stripeRingGeo, sMat);
    sRing.position.set(0, sy, 0);
    animGroup.add(sRing);
  }
  stripeRingGeo.dispose();

  // 3. Asymmetric Side Electrical Junction Box & Power Conduit (-X side)
  const boxCenterX = -(L.rPoleBot + L.boxW * 0.5 + 0.022 * S);
  const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.018 * S, 2, L.smooth));
  const jBoxMesh = markNamedPart(makeMesh('junction_control_box', jBoxGeo, matPole));
  jBoxMesh.position.set(boxCenterX, L.boxY, 0);
  animGroup.add(jBoxMesh);
  jBoxGeo.dispose();

  const jDoorGeo = makeRecessedPanel(0.028 * S, L.boxH * 0.82, L.boxD * 0.82, 0.018 * S, 0.012 * S, 0.005 * S, { upAxis: '-x' });
  const jDoorMesh = makeMesh('junction_box_door', jDoorGeo, matTrim);
  jDoorMesh.position.set(boxCenterX - L.boxW * 0.5 - 0.004 * S, L.boxY, 0);
  animGroup.add(jDoorMesh);
  jDoorGeo.dispose();

  const jLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.060 * S, 0.024 * S, 0.005 * S, 1, 2.5));
  const jLatch = makeMesh('junction_box_latch', jLatchGeo, matIron);
  jLatch.position.set(boxCenterX - L.boxW * 0.5 - 0.018 * S, L.boxY, L.boxD * 0.28);
  animGroup.add(jLatch);
  jLatchGeo.dispose();

  for (const [bi, by] of [[1, L.boxY + L.boxH * 0.30], [2, L.boxY - L.boxH * 0.30]]) {
    makeStrutBetween(
      `junction_bracket_${bi}`,
      [-L.rPoleBot * 0.65, by, 0],
      [boxCenterX + L.boxW * 0.38, by, 0],
      0.016 * S, matIron, { embed: 0.016 * S, parent: animGroup }
    );
  }

  const rCable = 0.013 * S;
  const conduitPts = [
    [boxCenterX + 0.02 * S, L.boxY + L.boxH * 0.46, -0.02 * S],
    [boxCenterX + 0.03 * S, L.boxY + L.boxH * 0.64, -0.02 * S],
    [-(L.rPoleBot + 0.03 * S), L.boxY + L.boxH * 0.72, -0.02 * S],
    [-L.rPoleBot * 0.55, L.boxY + L.boxH * 0.76, -0.02 * S]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, rCable, 14, 8, { capEnds: true });
  const conduitMesh = makeMesh('junction_power_conduit', conduitGeo, matRubber);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const matVoltDecal = makeCanvasDecal('mat_cam_volt_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B824';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1C2026';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1C2026';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.54, h * 0.16);
    ctx2d.lineTo(w * 0.30, h * 0.54);
    ctx2d.lineTo(w * 0.48, h * 0.54);
    ctx2d.lineTo(w * 0.42, h * 0.84);
    ctx2d.lineTo(w * 0.70, h * 0.44);
    ctx2d.lineTo(w * 0.52, h * 0.44);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 128, height: 128, roughness: 0.38, metalness: 0.05 });
  mountSurfaceDecal('junction_warning_decal', jBoxMesh, matVoltDecal, [0.11 * S, 0.11 * S], {
    face: '+z', offsetUV: [0, 0.04 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. Optional Mid-Pole Traffic Warning Sign (hasWarningSign)
  if (L.hasWarningSign) {
    const signCenterZ = L.rPoleBot + 0.058 * S;
    const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.012 * S, 2, 2.5));
    const signBoard = markNamedPart(makeMesh('speed_warning_sign', signBoardGeo, matTrim));
    signBoard.position.set(0, L.signY, signCenterZ);
    animGroup.add(signBoard);
    signBoardGeo.dispose();

    const signRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW * 0.76, 0.032 * S, 0.022 * S, 0.005 * S, 1, 2.5));
    for (const [ri, ry] of [[1, L.signY + L.signH * 0.28], [2, L.signY - L.signH * 0.28]]) {
      const rail = makeMesh(`sign_rear_rail_${ri}`, signRailGeo, matIron);
      rail.position.set(0, ry, signCenterZ - L.signD * 0.5 - 0.008 * S);
      animGroup.add(rail);

      makeStrutBetween(
        `sign_clamp_strut_${ri}`,
        [0, ry, 0],
        [0, ry, signCenterZ - L.signD * 0.35],
        0.020 * S, matIron, { embed: 0.015 * S, parent: animGroup }
      );
    }
    signRailGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_speed_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7F9FC';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#1F252E';
      ctx2d.lineWidth = 14;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);

      // Red speed limit circle
      const cx = w * 0.5;
      const cy = h * 0.34;
      const rCirc = w * 0.28;
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rCirc, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#D92B3A';
      ctx2d.lineWidth = 22;
      ctx2d.stroke();

      ctx2d.fillStyle = '#181C22';
      ctx2d.font = 'bold 118px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('80', cx, cy + 6, rCirc * 1.55);

      // Stylized camera pictogram
      ctx2d.fillStyle = '#181C22';
      ctx2d.fillRect(w * 0.24, h * 0.62, w * 0.38, h * 0.14);
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.62, h * 0.65);
      ctx2d.lineTo(w * 0.78, h * 0.60);
      ctx2d.lineTo(w * 0.78, h * 0.78);
      ctx2d.lineTo(w * 0.62, h * 0.73);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.43, h * 0.69, 20, 0, Math.PI * 2);
      ctx2d.fill();

      ctx2d.fillStyle = '#181C22';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.fillText('SPEED CAM', w * 0.5, h * 0.87, w - 68);
    }, { width: 512, height: 512, roughness: 0.30, metalness: 0.04, transparent: false });

    mountSurfaceDecal('warning_sign_front_graphic', signBoard, matSignDecal, [L.signW * 0.90, L.signH * 0.90], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 5. Cantilevered Speed Camera Head Assembly (Zeroed Rest Pose Pivot)
  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.10 * S, L.camCenterZ - L.camD * 0.35 + 0.06 * S, 0.014 * S, 2, 2.5));
  const armMesh = markNamedPart(makeMesh('camera_cantilever_arm', armGeo, matIron));
  armMesh.position.set(0, L.camMountY, (L.camCenterZ - L.camD * 0.35) * 0.5);
  animGroup.add(armMesh);
  armGeo.dispose();

  makeStrutBetween(
    'camera_arm_brace',
    [0, L.camMountY - 0.34 * S, L.rPoleTop * 0.55],
    [0, L.camMountY - 0.02 * S, L.camCenterZ - L.camD * 0.20],
    0.022 * S, matIron, { embed: 0.022 * S, parent: animGroup }
  );

  const cameraHeadPivot = markNamedPart(mountPivotAtLocal('camera_head_pivot', animGroup, [0, L.camMountY, L.camCenterZ], {
    role: 'camera_aim',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y'],
    limitsDeg: { x: [-20, 20], y: [-45, 45] }
  }));

  const camBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.camW, L.camH, L.camD, 0.028 * S, 2, L.smooth, 0.96));
  const camBody = markNamedPart(makeMesh('camera_housing_body', camBodyGeo, matHousing));
  camBody.position.set(0, 0, 0);
  cameraHeadPivot.add(camBody);
  camBodyGeo.dispose();

  // Weatherproof overhanging rain hood (stepped cleanly proud of housing sides)
  const hoodTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.camW + 0.028 * S, 0.036 * S, L.camD + 0.14 * S, 0.010 * S, 2, 2.5));
  const hoodTop = markNamedPart(makeMesh('camera_rain_hood_top', hoodTopGeo, matIron));
  hoodTop.position.set(0, L.camH * 0.5 + 0.010 * S, 0.055 * S);
  cameraHeadPivot.add(hoodTop);
  hoodTopGeo.dispose();

  const hoodCheekPts = [
    [0, 0], [0.14 * S, 0], [0.06 * S, -0.22 * S], [0, -0.24 * S]
  ];
  const hoodCheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodCheekPts, 0.020 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`camera_hood_cheek_${sx > 0 ? 'l' : 'r'}`, hoodCheekGeo, matIron);
    cheek.position.set(sx * (L.camW * 0.5 + 0.006 * S), L.camH * 0.5 + 0.004 * S, L.camD * 0.5 - 0.015 * S);
    cameraHeadPivot.add(cheek);
  }
  hoodCheekGeo.dispose();

  // Front recessed optical faceplate (+Z)
  const facePanelGeo = makeRecessedPanel(L.camW * 0.84, L.camH * 0.84, 0.036 * S, 0.024 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' });
  const facePanel = markNamedPart(makeMesh('camera_optical_faceplate', facePanelGeo, matIron));
  facePanel.position.set(0, 0, L.camD * 0.5 + 0.006 * S);
  cameraHeadPivot.add(facePanel);
  facePanelGeo.dispose();

  // Upper Strobe Flash Window (+Z)
  const flashW = L.camW * 0.58;
  const flashH = L.camH * 0.24;
  const flashY = L.camH * 0.19;
  const flashBezelGeo = makeRecessedPanel(flashW, flashH, 0.030 * S, 0.018 * S, 0.016 * S, 0.005 * S, { upAxis: '+z' });
  const flashBezel = makeMesh('camera_flash_bezel', flashBezelGeo, matTrim);
  flashBezel.position.set(0, flashY, L.camD * 0.5 + 0.016 * S);
  cameraHeadPivot.add(flashBezel);
  flashBezelGeo.dispose();

  const flashCoreGeo = makeRoundedBox(flashW * 0.78, flashH * 0.68, 0.012 * S, 0.004 * S, 1, 2.4);
  const flashCore = markNamedPart(makeMesh('camera_flash_emitter', flashCoreGeo, matFlash, false));
  flashCore.position.set(0, flashY, L.camD * 0.5 + 0.018 * S);
  cameraHeadPivot.add(flashCore);
  flashCoreGeo.dispose();

  const flashGlassGeo = makeRoundedBox(flashW * 0.82, flashH * 0.72, 0.008 * S, 0.003 * S, 1, 2.4);
  const flashGlass = makeMesh('camera_flash_glass', flashGlassGeo, matGlass, false);
  flashGlass.position.set(0, flashY, L.camD * 0.5 + 0.030 * S);
  cameraHeadPivot.add(flashGlass);
  flashGlassGeo.dispose();

  // Lower Telephoto Camera Lens Barrel (+Z)
  const rLens = 0.095 * S;
  const lensY = -L.camH * 0.14;
  const lensBarrelGeo = makeLatheProfile([
    [0, 0], [rLens * 1.12, 0], [rLens * 1.12, 0.025 * S],
    [rLens, 0.030 * S], [rLens, 0.088 * S], [rLens * 0.86, 0.094 * S],
    [rLens * 0.78, 0.072 * S], [0, 0.072 * S]
  ], 18);
  const lensBarrel = markNamedPart(makeMesh('camera_lens_barrel', lensBarrelGeo, matIron));
  lensBarrel.rotation.x = Math.PI * 0.5;
  lensBarrel.position.set(0, lensY, L.camD * 0.5 + 0.004 * S);
  cameraHeadPivot.add(lensBarrel);
  lensBarrelGeo.dispose();

  const lensTrimGeo = makeLatheProfile([
    [0, 0], [rLens * 0.88, 0], [rLens * 0.88, 0.010 * S], [rLens * 0.76, 0.010 * S], [0, 0.010 * S]
  ], 16);
  const lensTrim = makeMesh('camera_lens_trim_ring', lensTrimGeo, matTrim);
  lensTrim.rotation.x = Math.PI * 0.5;
  lensTrim.position.set(0, lensY, L.camD * 0.5 + 0.088 * S);
  cameraHeadPivot.add(lensTrim);
  lensTrimGeo.dispose();

  const lensGlassGeo = new THREE.SphereGeometry(rLens * 0.74, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.45);
  const lensGlass = makeMesh('camera_lens_glass', lensGlassGeo, matGlass, false);
  lensGlass.rotation.x = Math.PI * 0.5;
  lensGlass.position.set(0, lensY, L.camD * 0.5 + 0.056 * S);
  cameraHeadPivot.add(lensGlass);
  lensGlassGeo.dispose();

  // Radar Status LED Indicator (+X side of lower front)
  const statusBezelGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.018 * S], [0.016 * S, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const statusBezel = makeMesh('radar_status_bezel', statusBezelGeo, matTrim);
  statusBezel.rotation.x = Math.PI * 0.5;
  statusBezel.position.set(L.camW * 0.30, lensY + 0.055 * S, L.camD * 0.5 + 0.010 * S);
  cameraHeadPivot.add(statusBezel);
  statusBezelGeo.dispose();

  const statusLedGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
  const statusLed = markNamedPart(makeMesh('radar_status_led', statusLedGeo, matStatus, false));
  statusLed.position.set(L.camW * 0.30, lensY + 0.055 * S, L.camD * 0.5 + 0.028 * S);
  cameraHeadPivot.add(statusLed);
  statusLedGeo.dispose();

  // Back-3/4 Polish: Rear Service Hatch, Hinges, Lock & Cooling Louvers (-Z)
  const rearHatchGeo = makeRecessedPanel(L.camW * 0.76, L.camH * 0.78, 0.026 * S, 0.020 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' });
  const rearHatch = markNamedPart(makeMesh('camera_rear_hatch', rearHatchGeo, matPole));
  rearHatch.position.set(0, 0, -L.camD * 0.5 - 0.004 * S);
  cameraHeadPivot.add(rearHatch);
  rearHatchGeo.dispose();

  const hingeGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.068 * S], [0, 0.068 * S]
  ], 8);
  for (const [hi, hy] of [[1, L.camH * 0.20], [2, -L.camH * 0.20]]) {
    const hinge = makeMesh(`rear_hatch_hinge_${hi}`, hingeGeo, matIron);
    hinge.position.set(L.camW * 0.37, hy - 0.034 * S, -L.camD * 0.5 - 0.016 * S);
    cameraHeadPivot.add(hinge);
  }
  hingeGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.camW * 0.52, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.4));
  for (let li = 0; li < 3; li++) {
    const louver = makeMesh(`rear_cooling_louver_${li + 1}`, louverGeo, matIron);
    louver.position.set(0, -L.camH * 0.14 - li * 0.044 * S, -L.camD * 0.5 - 0.014 * S);
    louver.rotation.x = 0.25;
    cameraHeadPivot.add(louver);
  }
  louverGeo.dispose();

  // Side High-Visibility Reflective Stripes (+X and -X of camera housing)
  const matSideStripe = makeCanvasDecal('mat_cam_side_stripe', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.housing;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    const step = 44;
    for (let x = -h; x < w + h; x += step * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + step, h);
      ctx2d.lineTo(x + step + h * 0.65, 0);
      ctx2d.lineTo(x + h * 0.65, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.06, transparent: false });

  mountSurfaceDecal('camera_stripe_l', camBody, matSideStripe, [L.camD * 0.72, 0.12 * S], {
    face: '+x', offsetUV: [0, -0.11 * S], surfaceOffset: 0.0045 * S, parent: cameraHeadPivot
  });
  mountSurfaceDecal('camera_stripe_r', camBody, matSideStripe, [L.camD * 0.72, 0.12 * S], {
    face: '-x', offsetUV: [0, -0.11 * S], surfaceOffset: 0.0045 * S, parent: cameraHeadPivot
  });

  // Top Beacon & Asymmetric Telemetry Whip Antenna on Camera Crown
  const rBeacon = 0.052 * S;
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [rBeacon * 1.18, 0], [rBeacon * 1.12, 0.026 * S], [rBeacon * 0.94, 0.032 * S], [0, 0.032 * S]
  ], 14);
  const beaconBase = makeMesh('camera_beacon_base', beaconBaseGeo, matIron);
  beaconBase.position.set(0, L.camH * 0.5 + 0.024 * S, -0.04 * S);
  cameraHeadPivot.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconCoreGeo = makeLatheProfile([
    [0, 0], [rBeacon * 0.56, 0], [rBeacon * 0.50, 0.052 * S], [0, 0.062 * S]
  ], 12);
  const beaconCore = markNamedPart(makeMesh('beacon_core', beaconCoreGeo, matFlash, false));
  beaconCore.position.set(0, L.camH * 0.5 + 0.048 * S, -0.04 * S);
  cameraHeadPivot.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconDomeGeo = new THREE.SphereGeometry(rBeacon * 0.92, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62);
  const beaconDome = makeMesh('camera_beacon_dome', beaconDomeGeo, matGlass, false);
  beaconDome.position.set(0, L.camH * 0.5 + 0.062 * S, -0.04 * S);
  cameraHeadPivot.add(beaconDome);
  beaconDomeGeo.dispose();

  const antennaPts = [
    [L.camW * 0.34, L.camH * 0.5 + 0.015 * S, -L.camD * 0.28],
    [L.camW * 0.36, L.camH * 0.5 + 0.22 * S, -L.camD * 0.30],
    [L.camW * 0.37, L.camH * 0.5 + 0.42 * S, -L.camD * 0.32]
  ];
  const antennaGeo = makeTaperedTube(antennaPts, [0.014 * S, 0.008 * S, 0.005 * S], 10, 8, { capEnds: true });
  const antennaMesh = markNamedPart(makeMesh('telemetry_antenna', antennaGeo, matIron));
  cameraHeadPivot.add(antennaMesh);
  antennaGeo.dispose();

  // 6. Optional Top Photovoltaic Solar Panel Assembly (hasSolarPanel)
  if (L.hasSolarPanel) {
    const solarPivotY = L.poleTopY + 0.14 * S;
    const solarStemGeo = makeLatheProfile([
      [0, 0], [L.rPoleTop * 0.92, 0], [L.rPoleTop * 0.78, 0.16 * S], [0, 0.16 * S]
    ], 14);
    const solarStem = makeMesh('solar_mast_riser', solarStemGeo, matIron);
    solarStem.position.set(0, L.poleTopY - 0.015 * S, 0);
    animGroup.add(solarStem);
    solarStemGeo.dispose();

    const solarTilt = 0.46;
    const solarFrameGeo = makeRecessedPanel(L.solarW, L.solarH, L.solarD, 0.028 * S, 0.014 * S, 0.006 * S, { upAxis: '+y' });
    const solarFrame = markNamedPart(makeMesh('solar_panel_frame', solarFrameGeo, matTrim));
    solarFrame.position.set(0, solarPivotY + 0.04 * S, 0.02 * S);
    solarFrame.rotation.x = solarTilt;
    animGroup.add(solarFrame);
    solarFrameGeo.dispose();

    makeStrutBetween(
      'solar_brace_rear',
      [0, L.poleTopY - 0.04 * S, -L.rPoleTop * 0.6],
      [0, solarPivotY + 0.09 * S, -L.solarD * 0.24],
      0.015 * S, matIron, { embed: 0.015 * S, parent: animGroup }
    );

    const matSolarCells = makeCanvasDecal('mat_solar_cells_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#14294A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6AA8E8';
      ctx2d.lineWidth = 4;
      const cols = 6;
      const rows = 4;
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
      ctx2d.strokeStyle = '#9BC8F5';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 512, height: 384, roughness: 0.16, metalness: 0.22, transparent: false });

    mountSurfaceDecal('solar_cell_surface', solarFrame, matSolarCells, [L.solarW * 0.88, L.solarD * 0.88], {
      face: '+y', insideRecess: true, recessDepth: 0.008 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('vfx_flash', cameraHeadPivot, [0, flashY, L.camD * 0.5 + 0.045 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.hasSolarPanel ? L.poleTopY + 0.34 * S : L.poleTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('sign_mount', animGroup, [0, L.signY, L.rPoleBot + 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_plinth_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_speed_camera_pole',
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