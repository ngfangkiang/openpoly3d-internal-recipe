// Asset: studio_softbox_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: #11 interactive_prop (luminaire_signage) | Rig: static_diorama + head_tilt_pivot
export const meta = {
  id: 'studio_softbox_light',
  name: 'Studio Softbox Light',
  pack: 'lighting_lamps',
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
  affordances: ['placeable_floor', 'light_source', 'tiltable_head', 'customizable_colorway'],
  sceneTags: ['studio', 'softbox', 'lighting', 'lamp', 'photography', 'creator', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top cold-shoe accessory mount on the lamp housing for wireless triggers or microphones',
    slot_1: 'Side stand clamp mount for ballast power pack or coiled cable holder',
    vfx_emitter: 'Front center of the softbox diffuser panel for studio light beams or lens flare VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_matte',
      options: ['studio_matte', 'creator_coral', 'cinema_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.80,
      min: 1.35,
      max: 2.30,
      step: 0.05
    },
    hasHoneycombGrid: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBallastPack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: -1.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Key Softbox',
      values: { colorway: 'studio_matte', accentColor: '', standHeight: 1.80, hasHoneycombGrid: true, hasBallastPack: true, tiltAmount: 0.25, nightMode: false }
    },
    compact_min: {
      label: 'Compact Desk Fill Light',
      values: { colorway: 'creator_coral', accentColor: '', standHeight: 1.35, hasHoneycombGrid: false, hasBallastPack: false, tiltAmount: 0.10, nightMode: false }
    },
    grand_max: {
      label: 'Tall Cinema Boom Softbox',
      values: { colorway: 'cinema_brass', accentColor: '', standHeight: 2.30, hasHoneycombGrid: true, hasBallastPack: true, tiltAmount: 0.40, nightMode: false }
    },
    night_or_state: {
      label: 'Active Studio Key On',
      values: { colorway: 'studio_matte', accentColor: '#FF9E2C', standHeight: 1.85, hasHoneycombGrid: true, hasBallastPack: false, tiltAmount: 0.30, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Diffuser Fill Stand',
      values: { colorway: 'creator_coral', accentColor: '#00E5FF', standHeight: 1.60, hasHoneycombGrid: false, hasBallastPack: true, tiltAmount: -0.20, nightMode: false }
    }
  },
  relatedAssets: [
    'studio_ring_light',
    'cinema_fresnel_spotlight',
    'folding_reflector_disc',
    'studio_c_stand_boom'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_matte', 'creator_coral', 'cinema_brass'], 'studio_matte');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.35, 2.30, 1.80);
  const hasHoneycombGrid = options.hasHoneycombGrid !== undefined ? Boolean(options.hasHoneycombGrid) : true;
  const hasBallastPack = options.hasBallastPack !== undefined ? Boolean(options.hasBallastPack) : true;
  const tiltAmount = clamp(options.tiltAmount, -1.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasHoneycombGrid, hasBallastPack, tiltAmount, nightMode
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
    studio_matte: {
      body: '#2E333B',
      metal: '#B8C4D0',
      hood: '#242830',
      trim: '#D4A24C',
      rubber: '#1F2329',
      sandbag: '#525964',
      diffuser: '#FFF6E5',
      glow: '#FFF0D4',
      led: '#00E5FF'
    },
    creator_coral: {
      body: '#D8DEE6',
      metal: '#B8C4D0',
      hood: '#2B3345',
      trim: '#E05263',
      rubber: '#2A2F38',
      sandbag: '#475569',
      diffuser: '#FFF8EE',
      glow: '#FFE4C4',
      led: '#FF5C77'
    },
    cinema_brass: {
      body: '#363B44',
      metal: '#7D8794',
      hood: '#292624',
      trim: '#D4A24C',
      rubber: '#1E2126',
      sandbag: '#6E5539',
      diffuser: '#FFF4DF',
      glow: '#FFCA7A',
      led: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_matte;
  const glowHex = resolveHex(accentColor, pal.glow);
  const ledHex = resolveHex(accentColor, pal.led);

  const footH = 0.034;
  const legSpreadR = 0.43;
  const lowerHubY = 0.18;
  const upperHubY = 0.38;
  const yokeBaseY = standHeight - 0.34;
  const stage1Y = upperHubY + (yokeBaseY - upperHubY) * 0.45;
  const stage2Y = upperHubY + (yokeBaseY - upperHubY) * 0.76;
  const ballastY = upperHubY + (stage1Y - upperHubY) * 0.50;
  const headPivotY = yokeBaseY + 0.19;
  const yokeHalfW = 0.145;
  const lampW = 0.19;
  const lampH = 0.18;
  const lampD = 0.25;
  const lampCenterZ = -0.09;
  const hoodZ0 = 0.055;
  const hoodZMid = 0.205;
  const hoodZ1 = 0.355;
  const hoodFrontW = 0.60;
  const hoodFrontH = 0.48;
  const rTubeBot = 0.023;
  const rTubeMid = 0.018;
  const rTubeTop = 0.014;
  const rSpeedring = 0.084;
  const tiltRad = tiltAmount * 0.62;

  const L = strictLayout({
    standHeight, footH, legSpreadR, lowerHubY, upperHubY,
    yokeBaseY, stage1Y, stage2Y, ballastY, headPivotY, yokeHalfW,
    lampW, lampH, lampD, lampCenterZ,
    hoodZ0, hoodZMid, hoodZ1, hoodFrontW, hoodFrontH,
    rTubeBot, rTubeMid, rTubeTop, rSpeedring, tiltRad,
    hasHoneycombGrid, hasBallastPack
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.15, 2.55, 2.35);

  const matBody = makeMat('mat_softbox_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.16, hdrMetalness: 0.35, microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_softbox_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matHood = makeMat('mat_softbox_hood', 'cloth_accent', {
    color: pal.hood, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matTrim = makeMat('mat_softbox_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_softbox_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matSandbag = makeMat('mat_softbox_sandbag', 'cloth_accent', {
    color: pal.sandbag, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matDiffuser = makeMat('mat_softbox_diffuser', 'emissive_core', {
    color: pal.diffuser, roughness: 0.78, metalness: 0.0,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.38 : 0.14,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.38,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_softbox_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  const matRearScreen = makeCanvasDecal('mat_rear_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3E54';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('5600K', 26, 76, 175);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('85%', w - 26, 72, 100);
    ctx2d.fillStyle = '#1E2C3D';
    ctx2d.fillRect(26, 98, w - 52, 22);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(26, 98, (w - 52) * 0.85, 22);
    ctx2d.fillStyle = '#9FB3C8';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CRI 97+  CH 01  DMX', 26, 146, w - 52);
  }, {
    width: 320, height: 168, roughness: 0.14, metalness: 0.08, transparent: false,
    emissive: '#38BDF8', emissiveIntensity: nightMode ? 0.85 : 0.18,
    dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.18,
    nightEmissive: '#38BDF8', nightEmissiveIntensity: 0.85
  });

  const matSideBadge = makeCanvasDecal('mat_side_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1A1F26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PROLUX 300D', w * 0.5, h * 0.64, w - 28);
  }, { width: 256, height: 80, roughness: 0.30, metalness: 0.25, transparent: false });

  const matBallastScreen = makeCanvasDecal('mat_ballast_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#101820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B82F6';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 36px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('48V DC', 20, 56, 130);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('BAT 94%', w - 20, 54, 90);
    ctx2d.fillStyle = '#3FB950';
    for (let bi = 0; bi < 4; bi++) {
      ctx2d.fillRect(20 + bi * 52, 76, 42, 26);
    }
  }, {
    width: 256, height: 120, roughness: 0.16, metalness: 0.10, transparent: false,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 0.65 : 0.12,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.12,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 0.65
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_matte;
    const gHex = rHex(applied.accentColor, p.glow);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_softbox_body) matByName.mat_softbox_body.color.set(p.body);
    if (matByName.mat_softbox_metal) matByName.mat_softbox_metal.color.set(p.metal);
    if (matByName.mat_softbox_hood) matByName.mat_softbox_hood.color.set(p.hood);
    if (matByName.mat_softbox_trim) matByName.mat_softbox_trim.color.set(p.trim);
    if (matByName.mat_softbox_rubber) matByName.mat_softbox_rubber.color.set(p.rubber);
    if (matByName.mat_softbox_sandbag) matByName.mat_softbox_sandbag.color.set(p.sandbag);
    if (matByName.mat_softbox_diffuser) {
      matByName.mat_softbox_diffuser.color.set(p.diffuser);
      setDayEmissive(matByName.mat_softbox_diffuser, p.glow, 0.14);
      setNightEmissive(matByName.mat_softbox_diffuser, gHex, 1.38);
    }
    if (matByName.mat_softbox_led) {
      matByName.mat_softbox_led.color.set(lHex);
      setDayEmissive(matByName.mat_softbox_led, lHex, 0.28);
      setNightEmissive(matByName.mat_softbox_led, lHex, 1.50);
    }
    if (matByName.mat_rear_screen) {
      setDayEmissive(matByName.mat_rear_screen, '#38BDF8', 0.18);
      setNightEmissive(matByName.mat_rear_screen, '#38BDF8', 0.85);
    }
    if (matByName.mat_ballast_screen) {
      setDayEmissive(matByName.mat_ballast_screen, '#3FB950', 0.12);
      setNightEmissive(matByName.mat_ballast_screen, '#3FB950', 0.65);
    }
  });

  // 1. Tripod Spider Hubs & 3 Grounded Legs
  const spiderGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.036, 0], [0.044, 0.012], [0.044, 0.052], [0.034, 0.064], [0, 0.064]
  ], 14));
  const lowerSpider = markNamedPart(makeMesh('tripod_lower_spider', spiderGeo, matBody));
  lowerSpider.position.set(0, L.lowerHubY - 0.032, 0);
  animGroup.add(lowerSpider);

  const upperSpider = markNamedPart(makeMesh('tripod_upper_spider', spiderGeo, matBody));
  upperSpider.position.set(0, L.upperHubY - 0.032, 0);
  animGroup.add(upperSpider);
  spiderGeo.dispose();

  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.012, 0], [0.012, 0.016], [0.024, 0.020], [0.024, 0.040], [0.016, 0.046], [0, 0.046]
  ], 12));
  const spiderKnob = makeMesh('tripod_spider_knob', knobGeo, matTrim);
  spiderKnob.rotation.z = -Math.PI / 2;
  spiderKnob.position.set(0.036, L.upperHubY, 0);
  animGroup.add(spiderKnob);

  const footGeo = makeLatheProfile([
    [0, 0], [0.028, 0], [0.030, 0.010], [0.024, 0.024], [0.018, L.footH], [0, L.footH]
  ], 12);
  const legAngles = [Math.PI, Math.PI / 3, -Math.PI / 3];
  for (const [li, ang] of legAngles.entries()) {
    const sx = Math.sin(ang);
    const sz = Math.cos(ang);
    const fx = sx * L.legSpreadR;
    const fz = sz * L.legSpreadR;
    const footMesh = makeMesh(`tripod_foot_${li + 1}`, footGeo, matRubber);
    footMesh.position.set(fx, 0, fz);
    animGroup.add(footMesh);

    makeStrutBetween(
      `tripod_leg_${li + 1}`,
      [sx * 0.028, L.upperHubY, sz * 0.028],
      [fx, L.footH * 0.72, fz],
      [0.014, 0.012],
      matBody,
      { embed: 0.016, radialSeg: 10, parent: animGroup }
    );

    const midX = fx * 0.56;
    const midY = L.upperHubY * 0.44 + L.footH * 0.72 * 0.56;
    const midZ = fz * 0.56;
    makeStrutBetween(
      `tripod_brace_${li + 1}`,
      [sx * 0.028, L.lowerHubY, sz * 0.028],
      [midX, midY, midZ],
      [0.010, 0.010],
      matMetal,
      { embed: 0.014, radialSeg: 8, parent: animGroup }
    );
  }
  footGeo.dispose();

  // 2. 3-Stage Telescoping Center Column & Collar Clamps
  const mastBotGeo = makeLatheProfile([
    [0, L.lowerHubY - 0.04], [L.rTubeBot, L.lowerHubY - 0.04],
    [L.rTubeBot, L.stage1Y + 0.02], [0, L.stage1Y + 0.02]
  ], 14);
  const mastBot = markNamedPart(makeMesh('stand_column_lower', mastBotGeo, matBody));
  animGroup.add(mastBot);
  mastBotGeo.dispose();

  const mastMidGeo = makeLatheProfile([
    [0, L.stage1Y - 0.02], [L.rTubeMid, L.stage1Y - 0.02],
    [L.rTubeMid, L.stage2Y + 0.02], [0, L.stage2Y + 0.02]
  ], 14);
  const mastMid = markNamedPart(makeMesh('stand_column_mid', mastMidGeo, matMetal));
  animGroup.add(mastMid);
  mastMidGeo.dispose();

  const mastTopGeo = makeLatheProfile([
    [0, L.stage2Y - 0.02], [L.rTubeTop, L.stage2Y - 0.02],
    [L.rTubeTop, L.yokeBaseY + 0.02], [0, L.yokeBaseY + 0.02]
  ], 14);
  const mastTop = markNamedPart(makeMesh('stand_column_upper', mastTopGeo, matMetal));
  animGroup.add(mastTop);
  mastTopGeo.dispose();

  const clampCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.032], [0.030, -0.032], [0.034, -0.024], [0.034, 0.024], [0.026, 0.032], [0, 0.032]
  ], 14));
  for (const [ci, cy] of [L.stage1Y, L.stage2Y].entries()) {
    const collar = makeMesh(`stand_clamp_collar_${ci + 1}`, clampCollarGeo, matBody);
    collar.position.set(0, cy, 0);
    animGroup.add(collar);

    const cKnob = makeMesh(`stand_clamp_knob_${ci + 1}`, knobGeo, matTrim);
    cKnob.rotation.z = -Math.PI / 2;
    cKnob.position.set(0.028, cy, 0);
    animGroup.add(cKnob);
  }
  clampCollarGeo.dispose();

  // 3. Optional Clamped Ballast Power Pack, Coiled Cable & Tripod Sandbag
  if (L.hasBallastPack) {
    const ballastGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.155, 0.072, 0.014, 2, smoothVal));
    const ballastMesh = markNamedPart(makeMesh('ballast_power_pack', ballastGeo, matBody));
    ballastMesh.position.set(0.082, L.ballastY, 0);
    animGroup.add(ballastMesh);
    ballastGeo.dispose();

    const bClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.044, 0.058, 0.008, 1, 2.4));
    const bClamp = makeMesh('ballast_pole_clamp', bClampGeo, matMetal);
    bClamp.position.set(0.024, L.ballastY, 0);
    animGroup.add(bClamp);
    bClampGeo.dispose();

    mountSurfaceDecal('ballast_lcd_decal', ballastMesh, matBallastScreen, [0.070, 0.034], {
      face: '+z',
      offsetUV: [0, 0.032],
      surfaceOffset: 0.0045,
      parent: animGroup
    });

    const bLed = makeMesh('ballast_status_led', new THREE.SphereGeometry(0.007, 8, 6), matLed, false);
    bLed.position.set(0.082, L.ballastY - 0.036, 0.036);
    animGroup.add(bLed);

    // Coiled studio power cable rising along the mast from ballast to lamp base
    const cablePts = [];
    const cableTurns = 5;
    const cableSteps = 32;
    const cY0 = L.ballastY + 0.068;
    const cY1 = L.yokeBaseY - 0.02;
    for (let i = 0; i <= cableSteps; i++) {
      const t = i / cableSteps;
      const theta = t * Math.PI * 2 * cableTurns;
      const rC = 0.036 + Math.sin(t * Math.PI) * 0.012;
      const px = t < 0.08 ? 0.075 * (1 - t / 0.08) + Math.cos(theta) * rC * (t / 0.08) : Math.cos(theta) * rC;
      const pz = Math.sin(theta) * rC - 0.015 * t;
      const py = cY0 + (cY1 - cY0) * t;
      cablePts.push([px, py, pz]);
    }
    const cableGeo = makeTaperedTube(cablePts, 0.0065, { tubularSeg: 36, radialSeg: 6, capEnds: true });
    const cableMesh = markNamedPart(makeMesh('power_coiled_cable', cableGeo, matRubber));
    animGroup.add(cableMesh);
    cableGeo.dispose();

    // Saddle counterweight sandbag draped over the rear (-Z) tripod leg
    const bagT = 0.60;
    const bagY = L.upperHubY * (1 - bagT) + L.footH * 0.72 * bagT;
    const bagZ = -L.legSpreadR * bagT;
    const pouchGeo = makeSmoothBlob(0.056, {
      wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.6, scaleX: 0.78, scaleY: 1.15, scaleZ: 1.32, seed: 19
    });
    for (const [si, sx] of [-1, 1].entries()) {
      const pouch = makeMesh(`sandbag_pouch_${si === 0 ? 'r' : 'l'}`, pouchGeo, matSandbag);
      pouch.position.set(sx * 0.052, Math.max(0.068, bagY - 0.035), bagZ);
      pouch.rotation.z = -sx * 0.18;
      animGroup.add(pouch);
    }
    pouchGeo.dispose();

    const bagStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, 0.022, 0.086, 0.006, 1, 2.3));
    const bagStrap = markNamedPart(makeMesh('sandbag_bridge_strap', bagStrapGeo, matTrim));
    bagStrap.position.set(0, bagY + 0.012, bagZ);
    animGroup.add(bagStrap);
    bagStrapGeo.dispose();
  }

  // 4. Stationary U-Shaped Yoke Bracket on Top Spigot
  const spigotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.035], [0.026, -0.035], [0.030, -0.022], [0.030, 0.022], [0.022, 0.030], [0, 0.030]
  ], 14));
  const spigotMesh = markNamedPart(makeMesh('yoke_spigot_collar', spigotGeo, matTrim));
  spigotMesh.position.set(0, L.yokeBaseY, 0);
  animGroup.add(spigotMesh);
  spigotGeo.dispose();

  const yokeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2 + 0.034, 0.028, 0.040, 0.008, 2, smoothVal));
  const yokeBar = markNamedPart(makeMesh('yoke_crossbar', yokeBarGeo, matBody));
  yokeBar.position.set(0, L.yokeBaseY + 0.028, 0);
  animGroup.add(yokeBar);
  yokeBarGeo.dispose();

  const yokeArmH = L.headPivotY - (L.yokeBaseY + 0.020) + 0.026;
  const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, yokeArmH, 0.038, 0.008, 2, smoothVal));
  for (const sx of [-1, 1]) {
    const arm = makeMesh(`yoke_arm_${sx > 0 ? 'l' : 'r'}`, yokeArmGeo, matBody);
    arm.position.set(sx * L.yokeHalfW, L.yokeBaseY + 0.020 + yokeArmH * 0.5, 0);
    animGroup.add(arm);

    const tiltKnob = makeMesh(`yoke_tilt_knob_${sx > 0 ? 'l' : 'r'}`, knobGeo, matTrim);
    tiltKnob.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
    tiltKnob.position.set(sx * (L.yokeHalfW + 0.008), L.headPivotY, 0);
    animGroup.add(tiltKnob);
  }
  yokeArmGeo.dispose();
  knobGeo.dispose();

  // 5. Tiltable Softbox Head Assembly (Zeroed Rest Pose + Offset Group)
  const headTiltPivot = markNamedPart(mountPivotAtLocal('head_tilt_pivot', animGroup, [0, L.headPivotY, 0], {
    role: 'head_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: tiltAmount
  }));
  const headTiltOffset = makeOffsetGroup(headTiltPivot, 'head_tilt_offset', { rot: [L.tiltRad, 0, 0] });

  // Trunnion axle bridging yoke arms into lamp housing
  makeStrutBetween(
    'lamp_trunnion_axle',
    [-L.yokeHalfW, 0, 0],
    [L.yokeHalfW, 0, 0],
    [0.014, 0.014],
    matMetal,
    { embed: 0.012, radialSeg: 10, parent: headTiltOffset }
  );

  // Monolight COB Lamp Housing
  const lampBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lampW, L.lampH, L.lampD, 0.028, 2, smoothVal));
  const lampBody = markNamedPart(makeMesh('lamp_cob_housing', lampBodyGeo, matBody));
  lampBody.position.set(0, 0, L.lampCenterZ);
  headTiltOffset.add(lampBody);
  lampBodyGeo.dispose();

  // Side Recessed Cooling Louver Bays (+X / -X) & Brand Badge
  const ventGeoL = makeRecessedPanel(0.022, 0.088, 0.135, 0.014, 0.012, 0.004, { upAxis: '+x' });
  const ventL = makeMesh('lamp_cooling_vent_l', ventGeoL, matMetal);
  ventL.position.set(L.lampW * 0.5 + 0.002, 0.012, L.lampCenterZ + 0.010);
  headTiltOffset.add(ventL);
  ventGeoL.dispose();

  const ventGeoR = makeRecessedPanel(0.022, 0.088, 0.135, 0.014, 0.012, 0.004, { upAxis: '-x' });
  const ventR = makeMesh('lamp_cooling_vent_r', ventGeoR, matMetal);
  ventR.position.set(-L.lampW * 0.5 - 0.002, 0.012, L.lampCenterZ + 0.010);
  headTiltOffset.add(ventR);
  ventGeoR.dispose();

  mountSurfaceDecal('lamp_brand_badge', lampBody, matSideBadge, [0.115, 0.036], {
    face: '+x',
    offsetUV: [0, -0.056],
    surfaceOffset: 0.0045,
    parent: headTiltOffset
  });

  // Top Carry Handle Arch & Cold-Shoe Accessory Mount (Top-Down Polish)
  const handlePts = [
    [0, L.lampH * 0.5 - 0.010, L.lampCenterZ - 0.072],
    [0, L.lampH * 0.5 + 0.042, L.lampCenterZ - 0.055],
    [0, L.lampH * 0.5 + 0.048, L.lampCenterZ + 0.020],
    [0, L.lampH * 0.5 - 0.010, L.lampCenterZ + 0.042]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.011, { tubularSeg: 14, radialSeg: 8, capEnds: true });
  const carryHandle = markNamedPart(makeMesh('lamp_carry_handle', handleGeo, matRubber));
  headTiltOffset.add(carryHandle);
  handleGeo.dispose();

  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.016, 0.044, 0.004, 1, 2.4));
  const coldShoe = markNamedPart(makeMesh('lamp_cold_shoe', shoeGeo, matMetal));
  coldShoe.position.set(0, L.lampH * 0.5 + 0.007, L.lampCenterZ + 0.078);
  headTiltOffset.add(coldShoe);
  shoeGeo.dispose();

  // Rear Control Panel, OLED Screen & Rotary Dials (Back-3/4 Polish)
  const rearBayGeo = makeRecessedPanel(L.lampW * 0.80, L.lampH * 0.78, 0.024, 0.014, 0.012, 0.005, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('lamp_rear_control_bay', rearBayGeo, matRubber));
  rearBay.position.set(0, 0, L.lampCenterZ - L.lampD * 0.5 - 0.002);
  headTiltOffset.add(rearBay);
  rearBayGeo.dispose();

  mountSurfaceDecal('lamp_rear_oled', rearBay, matRearScreen, [0.112, 0.058], {
    face: '-z',
    offsetUV: [0, 0.024],
    surfaceOffset: 0.0045,
    insideRecess: true,
    recessDepth: 0.011,
    parent: headTiltOffset
  });

  const dialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.016, 0], [0.016, 0.018], [0.013, 0.022], [0, 0.022]
  ], 12));
  for (const [di, dx] of [-0.042, 0.042].entries()) {
    const dial = makeMesh(`lamp_rear_dial_${di + 1}`, dialGeo, matTrim);
    dial.rotation.x = -Math.PI / 2;
    dial.position.set(dx, -0.036, L.lampCenterZ - L.lampD * 0.5 - 0.004);
    headTiltOffset.add(dial);
  }
  dialGeo.dispose();

  const pwrLed = makeMesh('lamp_power_led', new THREE.SphereGeometry(0.007, 8, 6), matLed, false);
  pwrLed.position.set(0, -0.036, L.lampCenterZ - L.lampD * 0.5 - 0.006);
  headTiltOffset.add(pwrLed);

  // Bowens Speedring Collar
  const speedringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rSpeedring, 0], [L.rSpeedring + 0.008, 0.012],
    [L.rSpeedring + 0.008, 0.038], [L.rSpeedring, 0.050], [0, 0.050]
  ], 18));
  const speedring = markNamedPart(makeMesh('bowens_speedring', speedringGeo, matMetal));
  speedring.rotation.x = Math.PI / 2;
  speedring.position.set(0, 0, 0.022);
  headTiltOffset.add(speedring);
  speedringGeo.dispose();

  // Tapered Parabolic Softbox Hood via makeLoftSurface (Zero Raw Primitives)
  const makeRoundedRectProfile = (hw, hh, r) => {
    const pts = [];
    const corners = [
      [hw - r, hh - r, 0, Math.PI * 0.5],
      [-hw + r, hh - r, Math.PI * 0.5, Math.PI],
      [-hw + r, -hh + r, Math.PI, Math.PI * 1.5],
      [hw - r, -hh + r, Math.PI * 1.5, Math.PI * 2]
    ];
    for (const [cx, cy, a0, a1] of corners) {
      for (let k = 0; k < 4; k++) {
        const a = a0 + (a1 - a0) * (k / 3);
        pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
      }
    }
    return pts;
  };
  const profRear = makeRoundedRectProfile(L.rSpeedring, L.rSpeedring, 0.036);
  const profMid = makeRoundedRectProfile(L.hoodFrontW * 0.36, L.hoodFrontH * 0.36, 0.044);
  const profFront = makeRoundedRectProfile(L.hoodFrontW * 0.50, L.hoodFrontH * 0.50, 0.040);

  const hoodGeo = makeLoftSurface(
    [[0, 0, L.hoodZ0], [0, 0, L.hoodZMid], [0, 0, L.hoodZ1]],
    [
      { t: 0.0, profile: profRear },
      { t: 0.5, profile: profMid },
      { t: 1.0, profile: profFront }
    ],
    { tubularSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothStep: true }
  );
  const hoodMesh = markNamedPart(makeMesh('softbox_fabric_hood', hoodGeo, matHood));
  headTiltOffset.add(hoodMesh);
  hoodGeo.dispose();

  // 4 External Tension Rod Piping Ribs along Hood Diagonals
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const ribPts = [
        [sx * (L.rSpeedring * 0.72), sy * (L.rSpeedring * 0.72), L.hoodZ0 + 0.008],
        [sx * (L.hoodFrontW * 0.36), sy * (L.hoodFrontH * 0.36), L.hoodZMid],
        [sx * (L.hoodFrontW * 0.49), sy * (L.hoodFrontH * 0.49), L.hoodZ1 + 0.010]
      ];
      const ribGeo = makeTaperedTube(ribPts, [0.008, 0.007, 0.007], { tubularSeg: 10, radialSeg: 6, capEnds: true });
      const ribMesh = makeMesh(`softbox_rib_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, ribGeo, matTrim);
      headTiltOffset.add(ribMesh);
      ribGeo.dispose();
    }
  }

  // Front Recessed Perimeter Rim Lip
  const frontRimGeo = makeRecessedPanel(
    L.hoodFrontW + 0.022, L.hoodFrontH + 0.022, 0.056, 0.024, 0.038, 0.007, { upAxis: '+z' }
  );
  const frontRim = markNamedPart(makeMesh('softbox_front_rim', frontRimGeo, matHood));
  frontRim.position.set(0, 0, L.hoodZ1 + 0.016);
  headTiltOffset.add(frontRim);
  frontRimGeo.dispose();

  // Luminous Diffuser Panel under core_pivot (Energy Core Standard Node)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', headTiltOffset, [0, 0, L.hoodZ1 + 0.019], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-10, 10] }
  }));
  const diffuserGeo = makeRoundedBox(L.hoodFrontW - 0.034, L.hoodFrontH - 0.034, 0.014, 0.005, 1, 2.2);
  const diffuserMesh = markNamedPart(makeMesh('softbox_diffuser_panel', diffuserGeo, matDiffuser, false));
  corePivot.add(diffuserMesh);
  diffuserGeo.dispose();

  // Optional Fabric Honeycomb Egg-Crate Grid Louvers (Offset in Z to Prevent Coplanar Z-Fighting)
  if (L.hasHoneycombGrid) {
    const vSlatGeo = makeRoundedBox(0.007, L.hoodFrontH - 0.038, 0.022, 0.002, 1, 2.2);
    for (const [vi, vx] of [-0.15, 0, 0.15].entries()) {
      const vSlat = makeMesh(`honeycomb_v_slat_${vi + 1}`, vSlatGeo, matRubber);
      vSlat.position.set(vx, 0, L.hoodZ1 + 0.034);
      headTiltOffset.add(vSlat);
    }
    vSlatGeo.dispose();

    const hSlatGeo = makeRoundedBox(L.hoodFrontW - 0.038, 0.007, 0.018, 0.002, 1, 2.2);
    for (const [hi, hy] of [-0.11, 0, 0.11].entries()) {
      const hSlat = makeMesh(`honeycomb_h_slat_${hi + 1}`, hSlatGeo, matRubber);
      hSlat.position.set(0, hy, L.hoodZ1 + 0.039);
      headTiltOffset.add(hSlat);
    }
    hSlatGeo.dispose();
  }

  // Sockets & Analytical Colliders
  addSocket('top_stack', headTiltOffset, [0, L.lampH * 0.5 + 0.016, L.lampCenterZ + 0.078], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0.045, L.ballastY, 0], [0, Math.PI / 2, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_emitter', corePivot, [0, 0, 0.032], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });

  addAutoCollider([lowerSpider, upperSpider, mastBot, mastTop, yokeBar], {
    name: 'col_softbox_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([lampBody, hoodMesh, frontRim], {
    name: 'col_softbox_head',
    type: 'box',
    parentNode: headTiltOffset,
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