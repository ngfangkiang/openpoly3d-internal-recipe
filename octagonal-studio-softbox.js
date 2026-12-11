// Asset: octagonal_studio_softbox | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Parabolic 8-rib studio softbox with telescoping tripod stand, tilt yoke, COB strobe head, ballast controller & optional honeycomb grid.

export const meta = {
  id: 'octagonal_studio_softbox',
  name: 'Octagonal Studio Softbox',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'tiltable_head', 'customizable_colorway'],
  sceneTags: ['studio', 'softbox', 'lighting', 'lamp', 'photography', 'octabox', 'creator', 'strobe'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    light_emitter: 'Front center of the octagonal diffuser face for volumetric light cones or studio beam VFX',
    top_stack: 'Top cold-shoe accessory rail on the COB strobe housing for wireless triggers or small props',
    power_port: 'Rear power inlet on the stand-mounted ballast controller for studio power cables'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pro_matte_black',
      options: ['pro_matte_black', 'cinema_titanium', 'retro_studio_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.35,
      max: 2.35,
      step: 0.10
    },
    softboxDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.90,
      min: 0.65,
      max: 1.20,
      step: 0.05
    },
    hasHoneycombGrid: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltDeg: {
      type: 'number',
      group: 'state',
      default: 12,
      min: -35,
      max: 45,
      step: 5
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Pro Studio Key Light',
      values: { colorway: 'pro_matte_black', accentColor: '', standHeight: 1.85, softboxDiameter: 0.90, hasHoneycombGrid: true, tiltDeg: 12, nightMode: false }
    },
    compact_min: {
      label: 'Compact Rim Fill Light',
      values: { colorway: 'cinema_titanium', accentColor: '', standHeight: 1.35, softboxDiameter: 0.65, hasHoneycombGrid: false, tiltDeg: 0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Parabolic Octabox',
      values: { colorway: 'pro_matte_black', accentColor: '#FFF4E0', standHeight: 2.35, softboxDiameter: 1.20, hasHoneycombGrid: true, tiltDeg: 20, nightMode: false }
    },
    night_or_state: {
      label: 'Active RGB Studio Shoot',
      values: { colorway: 'cinema_titanium', accentColor: '#00E5FF', standHeight: 1.90, softboxDiameter: 0.95, hasHoneycombGrid: true, tiltDeg: 15, nightMode: true }
    },
    alt_silhouette: {
      label: 'Warm Tungsten Beauty Dish',
      values: { colorway: 'retro_studio_amber', accentColor: '#FF9E2C', standHeight: 1.65, softboxDiameter: 1.05, hasHoneycombGrid: false, tiltDeg: -10, nightMode: false }
    }
  },
  relatedAssets: [
    'studio_c_stand_boom',
    'cinema_rgb_tube_light',
    'folding_reflector_disc',
    'studio_strobe_monolight'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pro_matte_black', 'cinema_titanium', 'retro_studio_amber'], 'pro_matte_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.35, 2.35, 1.85);
  const softboxDiameter = clamp(options.softboxDiameter, 0.65, 1.20, 0.90);
  const hasHoneycombGrid = options.hasHoneycombGrid !== undefined ? Boolean(options.hasHoneycombGrid) : true;
  const tiltDeg = clamp(options.tiltDeg, -35, 45, 12);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, standHeight, softboxDiameter, hasHoneycombGrid, tiltDeg, nightMode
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
    pro_matte_black: {
      body: '#2C313A',
      cloth: '#23272F',
      metal: '#9AA4B2',
      accent: '#E03C31',
      rubber: '#1E2126',
      sandbag: '#4A433B',
      diffuserGlow: '#FFF5E4',
      ledGlow: '#00E5FF',
      screenAccent: '#00E5FF',
      kelvinText: '5600K'
    },
    cinema_titanium: {
      body: '#5A6370',
      cloth: '#2B303A',
      metal: '#C2CCD6',
      accent: '#2F6FD6',
      rubber: '#22262C',
      sandbag: '#3E4652',
      diffuserGlow: '#EEF7FF',
      ledGlow: '#00E5FF',
      screenAccent: '#4CC9F0',
      kelvinText: '6200K'
    },
    retro_studio_amber: {
      body: '#484038',
      cloth: '#2C2824',
      metal: '#D4A24C',
      accent: '#D97724',
      rubber: '#24201C',
      sandbag: '#6E5238',
      diffuserGlow: '#FFE3B3',
      ledGlow: '#FF9E2C',
      screenAccent: '#FF9E2C',
      kelvinText: '3200K'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.pro_matte_black;
  const diffuserHex = resolveHex(accentColor, pal.diffuserGlow);
  const ledHex = resolveHex(accentColor, pal.ledGlow);

  const rSoftbox = softboxDiameter * 0.5;
  const rFootSpread = clamp(0.38 + softboxDiameter * 0.16, 0.44, 0.60, 0.52);
  const footH = 0.036;
  const rFoot = 0.030;
  const lowerHubY = 0.22;
  const upperHubY = 0.48;
  const rTubeBase = 0.022;
  const rTubeMid = 0.017;
  const rTubeTop = 0.013;
  const yokeArmH = 0.19;
  const spigotY = Math.max(upperHubY + 0.42, standHeight - yokeArmH);
  const stage1TopY = upperHubY + (spigotY - upperHubY) * 0.44;
  const stage2TopY = upperHubY + (spigotY - upperHubY) * 0.78;
  const rLamp = 0.092;
  const lampLen = 0.24;
  const yokeHalfW = rLamp + 0.044;
  const speedringZ = 0.105;
  const rSpeedring = 0.102;
  const hoodDepth = softboxDiameter * 0.36;
  const diffuserZ = speedringZ + hoodDepth;
  const hoodLipD = 0.068;
  const hoodFrontZ = diffuserZ + hoodLipD;
  const tiltRad = (tiltDeg * Math.PI) / 180;
  const ballastY = upperHubY + (stage1TopY - upperHubY) * 0.48;

  const L = strictLayout({
    standHeight, softboxDiameter, rSoftbox, rFootSpread, footH, rFoot,
    lowerHubY, upperHubY, rTubeBase, rTubeMid, rTubeTop,
    yokeArmH, spigotY, stage1TopY, stage2TopY,
    rLamp, lampLen, yokeHalfW, speedringZ, rSpeedring,
    hoodDepth, diffuserZ, hoodLipD, hoodFrontZ, tiltRad, ballastY,
    hasHoneycombGrid
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const matBody = makeMat('mat_softbox_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.38, hdrMetalness: 0.68, microTexture: true, microKind: 'panel_lines'
  });
  const matCloth = makeMat('mat_softbox_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.85, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matMetal = makeMat('mat_softbox_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microTexture: true, microKind: 'knurled_grip'
  });
  const matSilver = makeMat('mat_softbox_reflector', 'metal_hardware', {
    color: '#DDE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
  });
  const matAccent = makeMat('mat_softbox_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.28, metalness: 0.50, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_softbox_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matSandbag = makeMat('mat_softbox_sandbag', 'cloth_accent', {
    color: pal.sandbag, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth'
  });
  const matDiffuser = makeMat('mat_softbox_diffuser', 'emissive_core', {
    color: '#F5F7FA',
    roughness: 0.58,
    metalness: 0.0,
    emissive: diffuserHex,
    emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: diffuserHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: diffuserHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_softbox_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const makeOctagonPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 + Math.PI / 8;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pro_matte_black;
    const dHex = rHex(applied.accentColor, p.diffuserGlow);
    const lHex = rHex(applied.accentColor, p.ledGlow);
    if (matByName.mat_softbox_body) matByName.mat_softbox_body.color.set(p.body);
    if (matByName.mat_softbox_cloth) matByName.mat_softbox_cloth.color.set(p.cloth);
    if (matByName.mat_softbox_metal) matByName.mat_softbox_metal.color.set(p.metal);
    if (matByName.mat_softbox_accent) matByName.mat_softbox_accent.color.set(p.accent);
    if (matByName.mat_softbox_rubber) matByName.mat_softbox_rubber.color.set(p.rubber);
    if (matByName.mat_softbox_sandbag) matByName.mat_softbox_sandbag.color.set(p.sandbag);
    if (matByName.mat_softbox_diffuser) {
      setDayEmissive(matByName.mat_softbox_diffuser, dHex, 0.22);
      setNightEmissive(matByName.mat_softbox_diffuser, dHex, 1.15);
    }
    if (matByName.mat_softbox_led) {
      matByName.mat_softbox_led.color.set(lHex);
      setDayEmissive(matByName.mat_softbox_led, lHex, 0.32);
      setNightEmissive(matByName.mat_softbox_led, lHex, 1.55);
    }
  });

  // 1. Tripod Light Stand Base (3 legs: 2 forward ±60 deg, 1 rear 180 deg)
  const legAngles = [Math.PI, Math.PI / 3, -Math.PI / 3];
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 1.04, L.footH * 0.35],
    [L.rFoot * 0.88, L.footH * 0.72], [L.rFoot * 0.74, L.footH], [0, L.footH]
  ], lodSeg(14, 10));

  for (let i = 0; i < 3; i++) {
    const ang = legAngles[i];
    const fx = Math.sin(ang) * L.rFootSpread;
    const fz = Math.cos(ang) * L.rFootSpread;
    const footMesh = makeMesh(`tripod_foot_${i + 1}`, footGeo, matRubber);
    footMesh.position.set(fx, 0, fz);
    animGroup.add(footMesh);

    const legTop = [Math.sin(ang) * 0.028, L.upperHubY, Math.cos(ang) * 0.028];
    const legBot = [fx, L.footH * 0.78, fz];
    makeStrutBetween(`tripod_leg_${i + 1}`, legTop, legBot, [0.014, 0.012], matBody, {
      embed: 0.016, radialSeg: lodSeg(10, 8), parent: animGroup
    });

    const midX = (legTop[0] + legBot[0]) * 0.52;
    const midY = (legTop[1] + legBot[1]) * 0.48;
    const midZ = (legTop[2] + legBot[2]) * 0.52;
    const spreaderStart = [Math.sin(ang) * 0.024, L.lowerHubY, Math.cos(ang) * 0.024];
    makeStrutBetween(`tripod_spreader_${i + 1}`, spreaderStart, [midX, midY, midZ], [0.010, 0.009], matMetal, {
      embed: 0.014, radialSeg: lodSeg(8, 6), parent: animGroup
    });
  }
  footGeo.dispose();

  const lowerHubGeo = makeLatheProfile([
    [0, 0], [0.036, 0], [0.042, 0.018], [0.042, 0.056], [0.034, 0.072], [0, 0.072]
  ], lodSeg(16, 10));
  const lowerHub = markNamedPart(makeMesh('stand_lower_hub', lowerHubGeo, matBody));
  lowerHub.position.set(0, L.lowerHubY - 0.036, 0);
  animGroup.add(lowerHub);
  lowerHubGeo.dispose();

  const upperHubGeo = makeLatheProfile([
    [0, 0], [0.040, 0], [0.046, 0.020], [0.046, 0.068], [0.036, 0.086], [0, 0.086]
  ], lodSeg(16, 10));
  const upperHub = markNamedPart(makeMesh('stand_upper_hub', upperHubGeo, matBody));
  upperHub.position.set(0, L.upperHubY - 0.042, 0);
  animGroup.add(upperHub);
  upperHubGeo.dispose();

  const hubKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058, 0.024, 0.024, 0.008, 2, smoothVal));
  const hubKnob = makeMesh('stand_hub_lock_knob', hubKnobGeo, matAccent);
  hubKnob.position.set(0.056, L.upperHubY, 0);
  animGroup.add(hubKnob);
  hubKnobGeo.dispose();

  // Asymmetric Studio Sandbag Counterweight draped on the rear (-Z) tripod leg
  const bagZ = -L.rFootSpread * 0.56;
  const bagY = L.footH + 0.145;
  const bagGeo = makeSmoothBlob(0.088, {
    wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.08, freq: 2.6, scaleX: 1.25, scaleY: 0.62, scaleZ: 0.92, seed: 19
  });
  const sandbagL = markNamedPart(makeMesh('studio_sandbag_l', bagGeo, matSandbag));
  sandbagL.position.set(0.068, bagY - 0.015, bagZ);
  sandbagL.rotation.set(0.18, 0.06, -0.35);
  animGroup.add(sandbagL);
  const sandbagR = makeMesh('studio_sandbag_r', bagGeo, matSandbag);
  sandbagR.position.set(-0.068, bagY - 0.015, bagZ);
  sandbagR.rotation.set(0.18, -0.06, 0.35);
  animGroup.add(sandbagR);
  bagGeo.dispose();

  const bagBridgeGeo = makeTaperedTube([
    [-0.072, bagY + 0.005, bagZ], [-0.032, bagY + 0.048, bagZ],
    [0.032, bagY + 0.048, bagZ], [0.072, bagY + 0.005, bagZ]
  ], 0.022, lodSeg(12, 8), lodSeg(8, 6), { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] });
  const bagBridge = makeMesh('studio_sandbag_strap', bagBridgeGeo, matRubber);
  animGroup.add(bagBridge);
  bagBridgeGeo.dispose();

  // 2. 3-Stage Telescoping Center Column + Locking Collars
  const makeColumnStage = (name, rOuter, yBot, yTop, mat) => {
    const g = makeLatheProfile([
      [0, yBot], [rOuter, yBot], [rOuter, yTop], [0, yTop]
    ], lodSeg(14, 10));
    const m = markNamedPart(makeMesh(name, g, mat));
    animGroup.add(m);
    g.dispose();
    return m;
  };
  makeColumnStage('stand_column_stage1', L.rTubeBase, L.lowerHubY - 0.02, L.stage1TopY, matBody);
  makeColumnStage('stand_column_stage2', L.rTubeMid, L.stage1TopY - 0.04, L.stage2TopY, matBody);
  makeColumnStage('stand_column_stage3', L.rTubeTop, L.stage2TopY - 0.04, L.spigotY + 0.02, matMetal);

  const collarGeo = makeLatheProfile([
    [0, -0.034], [0.030, -0.034], [0.033, -0.022], [0.033, 0.022], [0.028, 0.034], [0, 0.034]
  ], lodSeg(14, 10));
  const collarKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046, 0.020, 0.022, 0.006, 2, smoothVal));
  for (const [idx, cy] of [[1, L.stage1TopY], [2, L.stage2TopY]]) {
    const col = makeMesh(`stand_lock_collar_${idx}`, collarGeo, matRubber);
    col.position.set(0, cy, 0);
    animGroup.add(col);
    const kn = makeMesh(`stand_lock_knob_${idx}`, collarKnobGeo, matAccent);
    kn.position.set(idx === 1 ? 0.042 : -0.042, cy, 0);
    animGroup.add(kn);
  }
  collarGeo.dispose();
  collarKnobGeo.dispose();

  // 3. Stand-Mounted Power Ballast / DMX Controller Box + OLED Telemetry Decal + Power Cable
  const ballastW = 0.125;
  const ballastH = 0.21;
  const ballastD = 0.072;
  const ballastGeo = bakeConvexEdgeHighlight(makeRoundedBox(ballastW, ballastH, ballastD, 0.012, 2, smoothVal));
  const ballastMesh = markNamedPart(makeMesh('power_ballast_box', ballastGeo, matBody));
  ballastMesh.position.set(0, L.ballastY, -(L.rTubeBase + ballastD * 0.5 + 0.008));
  animGroup.add(ballastMesh);
  ballastGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.056, 0.062, 0.008, 2, smoothVal));
  const ballastClamp = makeMesh('power_ballast_clamp', clampGeo, matMetal);
  ballastClamp.position.set(0, L.ballastY, -0.012);
  animGroup.add(ballastClamp);
  clampGeo.dispose();

  const matBallastScreen = makeCanvasDecal('mat_ballast_oled', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.screenAccent;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6F4FF';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(pal.kelvinText, w * 0.5, 92, w - 44);
    ctx2d.fillStyle = pal.screenAccent;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('100% DMX', w * 0.5, 158, w - 44);
    ctx2d.fillStyle = '#253240';
    ctx2d.fillRect(36, 186, w - 72, 28);
    ctx2d.fillStyle = pal.screenAccent;
    ctx2d.fillRect(36, 186, (w - 72) * 0.85, 28);
  }, {
    width: 256, height: 256, roughness: 0.16, metalness: 0.1, transparent: false,
    dayEmissive: pal.screenAccent, dayEmissiveIntensity: 0.25,
    nightEmissive: pal.screenAccent, nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('ballast_oled_display', ballastMesh, matBallastScreen, [ballastW * 0.72, ballastH * 0.44], {
    face: '-z', offsetUV: [0, 0.025], surfaceOffset: 0.0045, parent: animGroup
  });

  const ballastLed = makeMesh('ballast_status_led', new THREE.SphereGeometry(0.009, 8, 6), matLed, false);
  ballastLed.position.set(0.034, L.ballastY - 0.068, -(L.rTubeBase + ballastD + 0.010));
  animGroup.add(ballastLed);

  const cableGeo = makeTaperedTube([
    [0, L.ballastY + ballastH * 0.46, -(L.rTubeBase + ballastD * 0.45)],
    [-0.036, L.ballastY + ballastH * 0.85, -0.048],
    [-0.032, L.stage2TopY, -0.036],
    [-0.024, L.spigotY - 0.04, -0.028],
    [0, L.spigotY + 0.01, -0.018]
  ], 0.0065, lodSeg(18, 12), lodSeg(8, 6));
  const powerCable = markNamedPart(makeMesh('stand_power_cable', cableGeo, matRubber));
  animGroup.add(powerCable);
  cableGeo.dispose();

  // 4. Pan-Yaw Pivot & U-Shaped Studio Yoke
  const headYawPivot = markNamedPart(mountPivotAtLocal('head_yaw_pivot', animGroup, [0, L.spigotY, 0], {
    role: 'lamp_pan_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const spigotGeo = makeLatheProfile([
    [0, -0.030], [0.026, -0.030], [0.028, 0.010], [0.028, 0.048], [0.022, 0.056], [0, 0.056]
  ], lodSeg(14, 10));
  const spigotReceiver = markNamedPart(makeMesh('yoke_spigot_receiver', spigotGeo, matMetal));
  headYawPivot.add(spigotReceiver);
  spigotGeo.dispose();

  const yokeCrossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2 + 0.032, 0.026, 0.042, 0.008, 2, smoothVal));
  const yokeCross = markNamedPart(makeMesh('yoke_crossbar', yokeCrossGeo, matBody));
  yokeCross.position.set(0, 0.056, 0);
  headYawPivot.add(yokeCross);
  yokeCrossGeo.dispose();

  const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, L.yokeArmH - 0.028, 0.040, 0.007, 2, smoothVal));
  const trunnionKnobGeo = makeLatheProfile([
    [0, 0], [0.024, 0], [0.030, 0.012], [0.030, 0.036], [0.022, 0.044], [0, 0.044]
  ], lodSeg(14, 10));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const arm = makeMesh(`yoke_arm_${tag}`, yokeArmGeo, matBody);
    arm.position.set(sx * L.yokeHalfW, 0.056 + (L.yokeArmH - 0.042) * 0.5, 0);
    headYawPivot.add(arm);

    const knob = makeMesh(`yoke_tilt_knob_${tag}`, trunnionKnobGeo, sx > 0 ? matAccent : matMetal);
    knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(sx * (L.yokeHalfW + 0.010), L.yokeArmH, 0);
    headYawPivot.add(knob);
  }
  yokeArmGeo.dispose();
  trunnionKnobGeo.dispose();

  // 5. Tilt Pivot (Zeroed Rest Pose) & Offset Group
  const headTiltPivot = markNamedPart(mountPivotAtLocal('head_tilt_pivot', headYawPivot, [0, L.yokeArmH, 0], {
    role: 'lamp_tilt_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 55] }
  }));
  const headTiltOffset = makeOffsetGroup(headTiltPivot, 'head_tilt_offset', { rot: [L.tiltRad, 0, 0] });

  // 6. COB Strobe Monolight Body, Cooling Fins, Rear Grille, Handle & Bowens Speedring
  const lampBodyGeo = makeLatheProfile([
    [0, -L.lampLen], [L.rLamp * 0.86, -L.lampLen], [L.rLamp, -L.lampLen + 0.022],
    [L.rLamp, 0.068], [L.rLamp * 0.94, 0.088], [0, 0.088]
  ], lodSeg(20, 14));
  const lampBody = markNamedPart(makeMesh('cob_lamp_housing', lampBodyGeo, matBody));
  lampBody.rotation.x = Math.PI * 0.5;
  headTiltOffset.add(lampBody);
  lampBodyGeo.dispose();

  // Trunnion axle bridges connecting COB housing to yoke arms
  makeStrutBetween('lamp_trunnion_axle', [-L.yokeHalfW, 0, 0], [L.yokeHalfW, 0, 0], 0.014, matMetal, {
    embed: 0.010, radialSeg: 10, parent: headTiltOffset
  });

  // Radial heatsink cooling rings
  const finGeo = makeLatheProfile([
    [L.rLamp * 0.95, -0.007], [L.rLamp * 1.07, -0.005], [L.rLamp * 1.07, 0.005], [L.rLamp * 0.95, 0.007]
  ], lodSeg(20, 14));
  for (let fi = 0; fi < 4; fi++) {
    const fin = makeMesh(`cob_heatsink_fin_${fi + 1}`, finGeo, fi === 0 ? matAccent : matMetal);
    fin.rotation.x = Math.PI * 0.5;
    fin.position.set(0, 0, -L.lampLen + 0.056 + fi * 0.026);
    headTiltOffset.add(fin);
  }
  finGeo.dispose();

  // Recessed rear cooling fan grille + twin dimmer dials + carrying handle (back_34 detail)
  const rearGrilleGeo = makeRecessedPanel(L.rLamp * 1.12, L.rLamp * 1.12, 0.024, 0.018, 0.012, 0.005, { upAxis: '-z' });
  const rearGrille = markNamedPart(makeMesh('cob_rear_vent_grille', rearGrilleGeo, matRubber));
  rearGrille.position.set(0, 0.012, -L.lampLen - 0.004);
  headTiltOffset.add(rearGrille);
  rearGrilleGeo.dispose();

  const handleGeo = makeTaperedTube([
    [-0.052, -0.026, -L.lampLen + 0.012],
    [-0.054, -0.026, -L.lampLen - 0.064],
    [0.054, -0.026, -L.lampLen - 0.064],
    [0.052, -0.026, -L.lampLen + 0.012]
  ], 0.011, lodSeg(16, 10), lodSeg(8, 6));
  const rearHandle = markNamedPart(makeMesh('cob_rear_grip_handle', handleGeo, matRubber));
  headTiltOffset.add(rearHandle);
  handleGeo.dispose();

  const dialGeo = makeLatheProfile([
    [0, 0], [0.014, 0], [0.015, 0.014], [0.012, 0.018], [0, 0.018]
  ], lodSeg(12, 8));
  for (const [dIdx, dx] of [[1, -0.032], [2, 0.032]]) {
    const dial = makeMesh(`cob_dimmer_dial_${dIdx}`, dialGeo, dIdx === 1 ? matAccent : matMetal);
    dial.rotation.x = -Math.PI * 0.5;
    dial.position.set(dx, -0.056, -L.lampLen - 0.002);
    headTiltOffset.add(dial);
  }
  dialGeo.dispose();

  const rearLed = makeMesh('cob_rear_power_led', new THREE.SphereGeometry(0.007, 8, 6), matLed, false);
  rearLed.position.set(0, -0.056, -L.lampLen - 0.006);
  headTiltOffset.add(rearLed);

  // Top cold-shoe accessory rail
  const coldShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.018, 0.072, 0.004, 2, smoothVal));
  const coldShoe = markNamedPart(makeMesh('cob_cold_shoe_rail', coldShoeGeo, matMetal));
  coldShoe.position.set(0, L.rLamp + 0.006, -0.035);
  headTiltOffset.add(coldShoe);
  coldShoeGeo.dispose();

  // Bowens S-Type Speedring Adapter
  const speedringGeo = makeLatheProfile([
    [0, 0.078], [L.rSpeedring * 1.06, 0.078], [L.rSpeedring * 1.10, 0.094],
    [L.rSpeedring * 1.04, L.speedringZ + 0.022], [0, L.speedringZ + 0.022]
  ], lodSeg(16, 12));
  const speedring = markNamedPart(makeMesh('bowens_speedring', speedringGeo, matMetal));
  speedring.rotation.x = Math.PI * 0.5;
  headTiltOffset.add(speedring);
  speedringGeo.dispose();

  // 7. Parabolic Octagonal Softbox Shell + 8 External Tension Ribs + Hollow Front Hood Rim
  const unitOct = makeOctagonPts(1.0);
  const loftPath = [
    [0, 0, L.speedringZ],
    [0, 0, L.speedringZ + L.hoodDepth * 0.34],
    [0, 0, L.speedringZ + L.hoodDepth * 0.70],
    [0, 0, L.diffuserZ - 0.010]
  ];
  const loftStations = [
    { t: 0.0, profile: unitOct, scale: L.rSpeedring },
    { t: 0.34, profile: unitOct, scale: L.rSpeedring + (L.rSoftbox - L.rSpeedring) * 0.58 },
    { t: 0.70, profile: unitOct, scale: L.rSpeedring + (L.rSoftbox - L.rSpeedring) * 0.88 },
    { t: 1.0, profile: unitOct, scale: L.rSoftbox }
  ];
  const shellGeo = makeLoftSurface(loftPath, loftStations, {
    tubularSeg: lodSeg(14, 10),
    radialSeg: 8,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothCapNormals: false
  });
  const shellMesh = markNamedPart(makeMesh('octabox_parabolic_shell', shellGeo, matCloth));
  headTiltOffset.add(shellMesh);
  shellGeo.dispose();

  // 8 Tension Rib Seams running from speedring to front octagonal corners
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + Math.PI / 8;
    const cx = Math.cos(a);
    const sy = Math.sin(a);
    const ribPts = [
      [cx * L.rSpeedring * 1.02, sy * L.rSpeedring * 1.02, L.speedringZ],
      [cx * (L.rSpeedring + (L.rSoftbox - L.rSpeedring) * 0.59), sy * (L.rSpeedring + (L.rSoftbox - L.rSpeedring) * 0.59), L.speedringZ + L.hoodDepth * 0.34],
      [cx * (L.rSpeedring + (L.rSoftbox - L.rSpeedring) * 0.89), sy * (L.rSpeedring + (L.rSoftbox - L.rSpeedring) * 0.89), L.speedringZ + L.hoodDepth * 0.70],
      [cx * (L.rSoftbox + 0.006), sy * (L.rSoftbox + 0.006), L.diffuserZ + 0.008]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.010, 0.009, 0.008, 0.009], lodSeg(10, 6), 6);
    const rib = makeMesh(`octabox_rib_${i + 1}`, ribGeo, i % 2 === 0 ? matMetal : matRubber);
    headTiltOffset.add(rib);
    ribGeo.dispose();
  }

  // Hollow Octagonal Front Hood Lip & Reflective Silver Inner Bezel
  const outerRimPts = makeOctagonPts(L.rSoftbox + 0.012);
  const innerRimPts = makeOctagonPts(L.rSoftbox - 0.022);
  const hoodRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerRimPts, L.hoodLipD, 0.007, {
    axis: 'z',
    holes: [innerRimPts],
    bevelSegments: 2
  }));
  const hoodRim = markNamedPart(makeMesh('octabox_front_hood_rim', hoodRimGeo, matCloth));
  hoodRim.position.set(0, 0, L.diffuserZ + L.hoodLipD * 0.5 - 0.006);
  headTiltOffset.add(hoodRim);
  hoodRimGeo.dispose();

  const silverOuterPts = makeOctagonPts(L.rSoftbox - 0.022);
  const silverInnerPts = makeOctagonPts(L.rSoftbox - 0.036);
  const silverRimGeo = makeBeveledExtrude(silverOuterPts, L.hoodLipD * 0.72, 0.003, {
    axis: 'z',
    holes: [silverInnerPts],
    bevelSegments: 1
  });
  const silverRim = makeMesh('octabox_silver_inner_bezel', silverRimGeo, matSilver);
  silverRim.position.set(0, 0, L.diffuserZ + L.hoodLipD * 0.42);
  headTiltOffset.add(silverRim);
  silverRimGeo.dispose();

  // 8. Core Pivot (Energy Core) + Octagonal Diffuser Screen + Inner Baffle Ring
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', headTiltOffset, [0, 0, L.diffuserZ + 0.008], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z']
  }));

  const diffuserPts = makeOctagonPts(L.rSoftbox - 0.020);
  const diffuserGeo = makeBeveledExtrude(diffuserPts, 0.014, 0.004, { axis: 'z', bevelSegments: 1 });
  const diffuserMesh = markNamedPart(makeMesh('softbox_diffuser_core', diffuserGeo, matDiffuser, false));
  corePivot.add(diffuserMesh);
  diffuserGeo.dispose();

  const baffleOuterPts = makeOctagonPts(L.rSoftbox * 0.34);
  const baffleInnerPts = makeOctagonPts(L.rSoftbox * 0.30);
  const baffleGeo = makeBeveledExtrude(baffleOuterPts, 0.008, 0.002, {
    axis: 'z', holes: [baffleInnerPts], bevelSegments: 1
  });
  const baffleMesh = makeMesh('softbox_inner_baffle_ring', baffleGeo, matMetal, false);
  baffleMesh.position.set(0, 0, 0.010);
  corePivot.add(baffleMesh);
  baffleGeo.dispose();

  // 9. Optional Honeycomb Egg-Crate Grid (Structure Knob)
  if (L.hasHoneycombGrid) {
    const gridVelcroOuter = makeOctagonPts(L.rSoftbox + 0.020);
    const gridVelcroInner = makeOctagonPts(L.rSoftbox - 0.018);
    const velcroGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gridVelcroOuter, 0.028, 0.004, {
      axis: 'z', holes: [gridVelcroInner], bevelSegments: 1
    }));
    const velcroBand = markNamedPart(makeMesh('honeycomb_velcro_collar', velcroGeo, matAccent));
    velcroBand.position.set(0, 0, L.hoodFrontZ - 0.016);
    headTiltOffset.add(velcroBand);
    velcroGeo.dispose();

    const rGridMax = L.rSoftbox * 0.90;
    const slatCount = 5;
    const slatStep = (rGridMax * 1.56) / (slatCount - 1);
    for (let si = 0; si < slatCount; si++) {
      const offset = -rGridMax * 0.78 + si * slatStep;
      const halfSpan = Math.sqrt(Math.max(0.01, rGridMax * rGridMax - offset * offset)) * 0.96;
      const hSlatGeo = makeRoundedBox(halfSpan * 2, 0.007, 0.026, 0.002, 1, 2.2);
      const hSlat = makeMesh(`honeycomb_slat_h_${si + 1}`, hSlatGeo, matRubber);
      hSlat.position.set(0, offset, L.diffuserZ + 0.036);
      headTiltOffset.add(hSlat);
      hSlatGeo.dispose();

      const vSlatGeo = makeRoundedBox(0.007, halfSpan * 2, 0.020, 0.002, 1, 2.2);
      const vSlat = makeMesh(`honeycomb_slat_v_${si + 1}`, vSlatGeo, matRubber);
      vSlat.position.set(offset, 0, L.diffuserZ + 0.043);
      headTiltOffset.add(vSlat);
      vSlatGeo.dispose();
    }
  }

  // 10. Sockets & Analytical Colliders
  addSocket('light_emitter', corePivot, [0, 0, 0.042], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('top_stack', headTiltOffset, [0, L.rLamp + 0.018, -0.035], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('power_port', animGroup, [0, L.ballastY - ballastH * 0.5, -(L.rTubeBase + ballastD * 0.5 + 0.008)], [Math.PI * 0.5, 0, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider([lowerHub, upperHub, ballastMesh], {
    name: 'col_stand_base',
    type: 'box',
    parentNode: animGroup,
    pad: 0.02,
    layer: 'prop'
  });
  addAutoCollider([lampBody, shellMesh, hoodRim], {
    name: 'col_softbox_head',
    type: 'box',
    parentNode: headTiltOffset,
    pad: 0.02,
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