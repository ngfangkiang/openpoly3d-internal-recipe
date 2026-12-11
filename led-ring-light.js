// Asset: led_ring_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Creator-grade telescoping LED ring light with tripod stand, rear OLED dimmer pod,
// articulated tilt knuckle, inline power remote, and removable gooseneck phone clamp.

export const meta = {
  id: 'led_ring_light',
  name: 'LED Ring Light',
  pack: 'lighting_lamps',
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
  affordances: ['placeable_floor', 'studio_luminaire', 'tilting_head', 'customizable_colorway'],
  sceneTags: ['lighting', 'lamp', 'studio', 'ring_light', 'creator', 'streaming', 'modern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Center cold-shoe smartphone or compact camera mount inside the LED ring',
    top_stack: 'Top 12-o-clock cold-shoe mount for shotgun microphones or action cameras'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_matte',
      options: ['studio_matte', 'creator_pastel', 'pro_titanium']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.05,
      max: 1.95,
      step: 0.05
    },
    ringDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.32,
      max: 0.60,
      step: 0.02
    },
    hasPhoneMount: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAngle: {
      type: 'number',
      group: 'state',
      default: 0,
      min: -35,
      max: 35,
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
      label: 'Studio Creator 18"',
      values: { colorway: 'studio_matte', accentColor: '', standHeight: 1.55, ringDiameter: 0.46, hasPhoneMount: true, tiltAngle: 0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Desk Ring',
      values: { colorway: 'creator_pastel', accentColor: '', standHeight: 1.05, ringDiameter: 0.32, hasPhoneMount: false, tiltAngle: 10, nightMode: false }
    },
    grand_max: {
      label: 'Pro Broadcast 24"',
      values: { colorway: 'pro_titanium', accentColor: '', standHeight: 1.95, ringDiameter: 0.60, hasPhoneMount: true, tiltAngle: -10, nightMode: false }
    },
    night_or_state: {
      label: 'Neon Stream Mode',
      values: { colorway: 'studio_matte', accentColor: '#00E5FF', standHeight: 1.50, ringDiameter: 0.48, hasPhoneMount: true, tiltAngle: -15, nightMode: true }
    },
    alt_silhouette: {
      label: 'Warm Key Portrait',
      values: { colorway: 'pro_titanium', accentColor: '#FF9E2C', standHeight: 1.75, ringDiameter: 0.54, hasPhoneMount: false, tiltAngle: 20, nightMode: true }
    }
  },
  relatedAssets: [
    'studio_softbox_light',
    'broadcast_boom_mic',
    'creator_desk_webcam',
    'acoustic_foam_panel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_matte', 'creator_pastel', 'pro_titanium'], 'studio_matte');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.05, 1.95, 1.55);
  const ringDiameter = clamp(options.ringDiameter, 0.32, 0.60, 0.46);
  const hasPhoneMount = options.hasPhoneMount !== undefined ? Boolean(options.hasPhoneMount) : true;
  const tiltAngle = clamp(options.tiltAngle, -35, 35, 0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, standHeight, ringDiameter, hasPhoneMount, tiltAngle, nightMode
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
      body: '#2C313A',
      metal: '#5E6876',
      accentMetal: '#D4A24C',
      rubber: '#1E2228',
      led: '#FFF6E5',
      statusLed: '#00E5FF'
    },
    creator_pastel: {
      body: '#F2E8E4',
      metal: '#C9D2DC',
      accentMetal: '#E88FA0',
      rubber: '#4A4E58',
      led: '#FFF2DC',
      statusLed: '#FF6B9D'
    },
    pro_titanium: {
      body: '#48505C',
      metal: '#9AA6B4',
      accentMetal: '#E07A38',
      rubber: '#23272E',
      led: '#F0F7FF',
      statusLed: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_matte;
  const ledHex = resolveHex(accentColor, pal.led);
  const statusHex = resolveHex(accentColor, pal.statusLed);

  const S = clamp(ringDiameter / 0.46, 0.78, 1.24, 1.0);
  const rRing = ringDiameter * 0.5;
  const ringTubeW = 0.028 * S;
  const rRingInner = rRing - ringTubeW;
  const rRingOuter = rRing + ringTubeW;
  const ringDepth = 0.036 * S;
  const footH = 0.024 * S;
  const rFoot = 0.019 * S;
  const tripodSpread = clamp(0.24 + ringDiameter * 0.32, 0.34, 0.46, 0.39);
  const hubLowerY = 0.24;
  const hubUpperY = clamp(standHeight * 0.32, 0.36, 0.58, 0.48);
  const colletY = clamp(standHeight * 0.56, 0.56, 1.05, 0.84);
  const knuckleY = Math.max(colletY + 0.14, standHeight - ringDiameter - 0.055 * S);
  const ringCenterRelY = rRingOuter + 0.048 * S;
  const rHub = 0.026 * S;
  const rMastLower = 0.015 * S;
  const rMastUpper = 0.0115 * S;
  const rLeg = 0.0105 * S;
  const rSpreader = 0.0065 * S;
  const rCable = 0.0042 * S;
  const tiltRad = (tiltAngle * Math.PI) / 180;

  const L = strictLayout({
    S, standHeight, ringDiameter, rRing, ringTubeW, rRingInner, rRingOuter, ringDepth,
    footH, rFoot, tripodSpread, hubLowerY, hubUpperY, colletY, knuckleY, ringCenterRelY,
    rHub, rMastLower, rMastUpper, rLeg, rSpreader, rCable, tiltRad, hasPhoneMount
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const matBody = makeMat('mat_ring_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.48,
    metalness: 0.08,
    weathering: 'none'
  });
  const matMetal = makeMat('mat_ring_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matAccent = makeMat('mat_ring_accent', 'metal_hardware', {
    color: pal.accentMetal,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_ring_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matDiffuser = makeMat('mat_ring_diffuser', 'emissive_core', {
    color: '#FFFFFF',
    roughness: 0.16,
    metalness: 0.04,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matStatusLed = makeMat('mat_remote_led', 'emissive_core', {
    color: statusHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: statusHex,
    emissiveIntensity: nightMode ? 1.65 : 0.45,
    dayEmissive: statusHex,
    dayEmissiveIntensity: 0.45,
    nightEmissive: statusHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matOled = makeCanvasDecal('mat_ring_oled', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1018';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A394C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('5600K', 16, 48, 128);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('100%', w - 16, 48, 96);
    ctx2d.fillStyle = '#1D2836';
    ctx2d.fillRect(16, 68, w - 32, 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(16, 68, (w - 32) * 0.84, 16);
    ctx2d.fillStyle = '#8EA4BC';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CRI 97+  STUDIO PRO', 16, 112, w - 32);
  }, {
    width: 256,
    height: 128,
    roughness: 0.14,
    metalness: 0.10,
    transparent: false,
    emissive: '#A8E8FF',
    emissiveIntensity: nightMode ? 0.95 : 0.28,
    dayEmissive: '#A8E8FF',
    dayEmissiveIntensity: 0.28,
    nightEmissive: '#A8E8FF',
    nightEmissiveIntensity: 0.95
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_matte;
    const lHex = rHex(applied.accentColor, p.led);
    const sHex = rHex(applied.accentColor, p.statusLed);
    if (matByName.mat_ring_body) matByName.mat_ring_body.color.set(p.body);
    if (matByName.mat_ring_metal) matByName.mat_ring_metal.color.set(p.metal);
    if (matByName.mat_ring_accent) matByName.mat_ring_accent.color.set(p.accentMetal);
    if (matByName.mat_ring_rubber) matByName.mat_ring_rubber.color.set(p.rubber);
    if (matByName.mat_ring_diffuser) {
      setDayEmissive(matByName.mat_ring_diffuser, lHex, 0.35);
      setNightEmissive(matByName.mat_ring_diffuser, lHex, 1.55);
    }
    if (matByName.mat_remote_led) {
      matByName.mat_remote_led.color.set(sHex);
      setDayEmissive(matByName.mat_remote_led, sHex, 0.45);
      setNightEmissive(matByName.mat_remote_led, sHex, 1.65);
    }
    if (matByName.mat_ring_oled) {
      setDayEmissive(matByName.mat_ring_oled, '#A8E8FF', 0.28);
      setNightEmissive(matByName.mat_ring_oled, '#A8E8FF', 0.95);
    }
  });

  // 1. Tripod Stand & Telescoping Mast
  const standGroup = makeGroup('tripod_stand_group');
  animGroup.add(standGroup);

  const hubGeo = makeLatheProfile([
    [0, -0.024 * S],
    [L.rHub * 0.92, -0.024 * S],
    [L.rHub, -0.016 * S],
    [L.rHub, 0.016 * S],
    [L.rHub * 0.92, 0.024 * S],
    [0, 0.024 * S]
  ], lodSeg(16, 10));
  const hubUpper = markNamedPart(makeMesh('tripod_hub_upper', hubGeo, matBody));
  hubUpper.position.set(0, L.hubUpperY, 0);
  standGroup.add(hubUpper);

  const hubLower = markNamedPart(makeMesh('tripod_hub_lower', hubGeo, matBody));
  hubLower.position.set(0, L.hubLowerY, 0);
  standGroup.add(hubLower);
  hubGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0],
    [0.008 * S, 0],
    [0.008 * S, 0.014 * S],
    [0.017 * S, 0.018 * S],
    [0.017 * S, 0.032 * S],
    [0.012 * S, 0.036 * S],
    [0, 0.036 * S]
  ], lodSeg(14, 8));
  const hubKnob = makeMesh('tripod_lock_knob', knobGeo, matAccent);
  hubKnob.rotation.z = -Math.PI * 0.5;
  hubKnob.position.set(L.rHub * 0.85, L.hubLowerY, 0);
  standGroup.add(hubKnob);

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 0.96, L.footH * 0.45],
    [L.rFoot * 0.68, L.footH],
    [0, L.footH]
  ], lodSeg(14, 8));

  const legAngles = [0.96, -0.96, Math.PI];
  for (let i = 0; i < legAngles.length; i++) {
    const ang = legAngles[i];
    const sx = Math.sin(ang);
    const sz = Math.cos(ang);
    const fx = sx * L.tripodSpread;
    const fz = sz * L.tripodSpread;

    const foot = makeMesh(`tripod_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(fx, 0, fz);
    standGroup.add(foot);

    const pTop = [sx * (L.rHub * 0.65), L.hubUpperY, sz * (L.rHub * 0.65)];
    const pBot = [fx, L.footH * 0.65, fz];
    makeStrutBetween(`tripod_leg_${i + 1}`, pTop, pBot, [L.rLeg, L.rLeg * 0.92], matMetal, {
      embedA: 0.012 * S,
      embedB: 0.010 * S,
      radialSeg: lodSeg(10, 6),
      parent: standGroup
    });

    const midX = pTop[0] * 0.48 + pBot[0] * 0.52;
    const midY = pTop[1] * 0.48 + pBot[1] * 0.52;
    const midZ = pTop[2] * 0.48 + pBot[2] * 0.52;
    makeStrutBetween(
      `tripod_spreader_${i + 1}`,
      [sx * (L.rHub * 0.65), L.hubLowerY, sz * (L.rHub * 0.65)],
      [midX, midY, midZ],
      L.rSpreader,
      matBody,
      { embed: 0.008 * S, radialSeg: lodSeg(8, 6), parent: standGroup }
    );
  }
  footGeo.dispose();

  const lowerMastH = L.colletY - (L.hubLowerY - 0.03 * S);
  const lowerMastGeo = makeLatheProfile([
    [0, 0],
    [L.rMastLower, 0],
    [L.rMastLower, lowerMastH],
    [0, lowerMastH]
  ], lodSeg(16, 10));
  const lowerMast = markNamedPart(makeMesh('mast_tube_lower', lowerMastGeo, matBody));
  lowerMast.position.set(0, L.hubLowerY - 0.03 * S, 0);
  standGroup.add(lowerMast);
  lowerMastGeo.dispose();

  const colletGeo = makeLatheProfile([
    [0, -0.026 * S],
    [L.rMastLower * 1.38, -0.026 * S],
    [L.rMastLower * 1.46, -0.016 * S],
    [L.rMastLower * 1.46, 0.016 * S],
    [L.rMastUpper * 1.42, 0.026 * S],
    [0, 0.026 * S]
  ], lodSeg(16, 10));
  const colletLock = markNamedPart(makeMesh('mast_collet_lock', colletGeo, matAccent));
  colletLock.position.set(0, L.colletY, 0);
  standGroup.add(colletLock);
  colletGeo.dispose();

  const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.044 * S, 0.022 * S, 0.004 * S, 1, smoothVal));
  const lockLever = makeMesh('mast_lock_lever', leverGeo, matBody);
  lockLever.position.set(-L.rMastLower * 1.55, L.colletY + 0.004 * S, 0);
  lockLever.rotation.z = 0.22;
  standGroup.add(lockLever);
  leverGeo.dispose();

  const upperMastH = L.knuckleY - L.colletY + 0.02 * S;
  const upperMastGeo = makeLatheProfile([
    [0, 0],
    [L.rMastUpper, 0],
    [L.rMastUpper, upperMastH],
    [0, upperMastH]
  ], lodSeg(16, 10));
  const upperMast = markNamedPart(makeMesh('mast_tube_upper', upperMastGeo, matMetal));
  upperMast.position.set(0, L.colletY - 0.01 * S, 0);
  standGroup.add(upperMast);
  upperMastGeo.dispose();

  const spigotGeo = makeLatheProfile([
    [0, -0.018 * S],
    [L.rMastUpper * 1.55, -0.018 * S],
    [L.rMastUpper * 1.55, 0.012 * S],
    [L.rMastUpper * 1.15, 0.024 * S],
    [0, 0.024 * S]
  ], lodSeg(14, 8));
  const spigot = makeMesh('mast_top_spigot', spigotGeo, matBody);
  spigot.position.set(0, L.knuckleY - 0.014 * S, 0);
  standGroup.add(spigot);
  spigotGeo.dispose();

  // Inline Remote Control Puck & Routed Power Cable (Asymmetric Side Detail)
  const remoteY = L.colletY - 0.16;
  const remoteX = -0.036 * S;
  const remoteZ = -0.012 * S;
  const remoteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.092 * S, 0.018 * S, 0.006 * S, 2, smoothVal));
  const remoteBody = markNamedPart(makeMesh('inline_remote_body', remoteGeo, matRubber));
  remoteBody.position.set(remoteX, remoteY, remoteZ);
  standGroup.add(remoteBody);
  remoteGeo.dispose();

  const btnGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  for (let b = 0; b < 3; b++) {
    const btn = makeMesh(`remote_btn_${b + 1}`, btnGeo, b === 0 ? matAccent : matMetal);
    btn.position.set(remoteX, remoteY + (0.022 - b * 0.022) * S, remoteZ + 0.008 * S);
    standGroup.add(btn);
  }
  btnGeo.dispose();

  const ledDotGeo = new THREE.SphereGeometry(0.0038 * S, 8, 6);
  const remoteLed = makeMesh('remote_status_led', ledDotGeo, matStatusLed, false);
  remoteLed.position.set(remoteX, remoteY + 0.036 * S, remoteZ + 0.009 * S);
  standGroup.add(remoteLed);
  ledDotGeo.dispose();

  const cableUpperGeo = makeTaperedTube([
    [0, L.knuckleY + 0.015 * S, -0.018 * S],
    [-0.024 * S, L.knuckleY - 0.08 * S, -0.026 * S],
    [-0.038 * S, (L.knuckleY + remoteY) * 0.5, -0.020 * S],
    [remoteX, remoteY + 0.042 * S, remoteZ]
  ], L.rCable, lodSeg(16, 10), lodSeg(8, 6), { capEnds: true });
  standGroup.add(makeMesh('power_cable_upper', cableUpperGeo, matRubber));
  cableUpperGeo.dispose();

  const cableLowerGeo = makeTaperedTube([
    [remoteX, remoteY - 0.042 * S, remoteZ],
    [-0.048 * S, remoteY - 0.14, -0.022 * S],
    [-0.032 * S, L.hubLowerY + 0.04, -0.028 * S],
    [-0.014 * S, L.hubLowerY, -0.016 * S]
  ], L.rCable, lodSeg(14, 8), lodSeg(8, 6), { capEnds: true });
  standGroup.add(makeMesh('power_cable_lower', cableLowerGeo, matRubber));
  cableLowerGeo.dispose();

  // 2. Articulated Tilt Knuckle & LED Ring Head
  const ringHeadPivot = markNamedPart(mountPivotAtLocal('ring_head_pivot', animGroup, [0, L.knuckleY, 0], {
    role: 'lamp_head_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] }
  }));
  const ringHeadOffset = makeOffsetGroup(ringHeadPivot, 'ring_head_offset', { rot: [L.tiltRad, 0, 0] });

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.042 * S, 0.010 * S, 2, smoothVal));
  const knuckle = markNamedPart(makeMesh('tilt_knuckle_base', knuckleGeo, matBody));
  knuckle.position.set(0, 0.018 * S, 0);
  ringHeadOffset.add(knuckle);
  knuckleGeo.dispose();

  const tiltKnob = makeMesh('tilt_wing_knob', knobGeo, matAccent);
  tiltKnob.rotation.z = -Math.PI * 0.5;
  tiltKnob.position.set(0.014 * S, 0.008 * S, 0);
  ringHeadOffset.add(tiltKnob);
  knobGeo.dispose();

  const neckStemGeo = makeRoundedBox(0.034 * S, 0.038 * S, 0.030 * S, 0.007 * S, 1, smoothVal);
  const neckStem = makeMesh('ring_neck_stem', neckStemGeo, matMetal);
  neckStem.position.set(0, 0.048 * S, 0);
  ringHeadOffset.add(neckStem);
  neckStemGeo.dispose();

  // Sculpted Toroidal Ring Housing (Counter-clockwise Lathe Profile -> Outward Normals)
  const rOut = L.rRingOuter;
  const rIn = L.rRingInner;
  const rMid = L.rRing;
  const zBack = -L.ringDepth * 0.56;
  const zFrontLip = L.ringDepth * 0.24;
  const zSeat = L.ringDepth * 0.08;
  const housingProfile = [
    [rOut - 0.006 * S, zBack],
    [rOut, zBack + 0.007 * S],
    [rOut, zFrontLip - 0.005 * S],
    [rOut - 0.004 * S, zFrontLip],
    [rOut - 0.007 * S, zFrontLip],
    [rOut - 0.007 * S, zSeat],
    [rIn + 0.007 * S, zSeat],
    [rIn + 0.007 * S, zFrontLip],
    [rIn + 0.004 * S, zFrontLip],
    [rIn, zFrontLip - 0.005 * S],
    [rIn, zBack + 0.007 * S],
    [rIn + 0.006 * S, zBack],
    [rOut - 0.006 * S, zBack]
  ];
  const housingGeo = makeLatheProfile(housingProfile, lodSeg(48, 28), null, 45);
  const ringHousing = markNamedPart(makeMesh('ring_housing', housingGeo, matBody));
  ringHousing.rotation.x = Math.PI * 0.5;
  ringHousing.position.set(0, L.ringCenterRelY, 0);
  ringHeadOffset.add(ringHousing);
  housingGeo.dispose();

  // Outer Decorative Accent Bezel Ring
  const accentProfile = [
    [rOut + 0.001 * S, zBack + 0.011 * S],
    [rOut + 0.0045 * S, zBack + 0.013 * S],
    [rOut + 0.0045 * S, zFrontLip - 0.008 * S],
    [rOut + 0.001 * S, zFrontLip - 0.006 * S],
    [rOut + 0.001 * S, zBack + 0.011 * S]
  ];
  const accentRingGeo = makeLatheProfile(accentProfile, lodSeg(44, 24));
  const accentRing = makeMesh('ring_bezel_accent', accentRingGeo, matAccent);
  accentRing.rotation.x = Math.PI * 0.5;
  accentRing.position.set(0, L.ringCenterRelY, 0);
  ringHeadOffset.add(accentRing);
  accentRingGeo.dispose();

  // Frosted LED Diffuser under Standard core_pivot
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', ringHeadOffset, [0, L.ringCenterRelY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const dOut = rOut - 0.008 * S;
  const dIn = rIn + 0.008 * S;
  const zDiffBase = zSeat + 0.002 * S;
  const zDiffPeak = L.ringDepth * 0.56;
  const diffuserProfile = [
    [dOut, zDiffBase],
    [dOut - 0.002 * S, zDiffBase + 0.008 * S],
    [rMid + (dOut - rMid) * 0.55, zDiffPeak - 0.003 * S],
    [rMid, zDiffPeak],
    [rMid - (rMid - dIn) * 0.55, zDiffPeak - 0.003 * S],
    [dIn + 0.002 * S, zDiffBase + 0.008 * S],
    [dIn, zDiffBase],
    [dOut, zDiffBase]
  ];
  const diffuserGeo = makeLatheProfile(diffuserProfile, lodSeg(48, 28));
  const ringDiffuser = markNamedPart(makeMesh('ring_diffuser', diffuserGeo, matDiffuser, false));
  ringDiffuser.rotation.x = Math.PI * 0.5;
  corePivot.add(ringDiffuser);
  diffuserGeo.dispose();

  // Rear Control Pod, Dual Rotary Dimmers, Cooling Ribs & OLED Telemetry Decal (Back-3/4 Polish)
  const podW = clamp(ringDiameter * 0.34, 0.125, 0.185, 0.155);
  const podH = 0.068 * S;
  const podD = 0.028 * S;
  const rearPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(podW, podH, podD, 0.009 * S, 2, smoothVal));
  const rearPod = markNamedPart(makeMesh('ring_rear_pod', rearPodGeo, matBody));
  rearPod.position.set(0, L.ringCenterRelY - rMid + 0.004 * S, zBack - podD * 0.35);
  ringHeadOffset.add(rearPod);
  rearPodGeo.dispose();

  mountSurfaceDecal('ring_oled_decal', rearPod, matOled, [podW * 0.52, podH * 0.62], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0038 * S,
    parent: ringHeadOffset
  });

  const dialGeo = makeLatheProfile([
    [0, 0],
    [0.013 * S, 0],
    [0.013 * S, 0.014 * S],
    [0.0105 * S, 0.017 * S],
    [0, 0.017 * S]
  ], lodSeg(16, 10));
  for (const [dName, sx] of [['ring_dial_cct', -1], ['ring_dial_dim', 1]]) {
    const dial = makeMesh(dName, dialGeo, matAccent);
    dial.rotation.x = -Math.PI * 0.5;
    dial.position.set(sx * (podW * 0.37), L.ringCenterRelY - rMid + 0.004 * S, zBack - podD * 0.80);
    ringHeadOffset.add(dial);
  }
  dialGeo.dispose();

  const ventGeo = makeRoundedBox(0.036 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const ventAngles = [0.68, -0.68, 2.42, -2.42];
  for (let v = 0; v < ventAngles.length; v++) {
    const va = ventAngles[v];
    const vent = makeMesh(`ring_vent_rib_${v + 1}`, ventGeo, matMetal);
    vent.position.set(Math.sin(va) * rMid, L.ringCenterRelY + Math.cos(va) * rMid, zBack - 0.003 * S);
    vent.rotation.z = -va;
    ringHeadOffset.add(vent);
  }
  ventGeo.dispose();

  // Cold-Shoe Accessory Mounts (Top 12 o'clock + Left/Right 3 & 9 o'clock)
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.014 * S, 0.026 * S, 0.003 * S, 1, 2.5));
  const shoeTop = markNamedPart(makeMesh('ring_coldshoe_top', shoeGeo, matMetal));
  shoeTop.position.set(0, L.ringCenterRelY + rOut + 0.005 * S, -0.002 * S);
  ringHeadOffset.add(shoeTop);

  for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
    const shoeSide = makeMesh(`ring_coldshoe_${sTag}`, shoeGeo, matMetal);
    shoeSide.position.set(sx * (rOut + 0.005 * S), L.ringCenterRelY, -0.002 * S);
    shoeSide.rotation.z = -sx * Math.PI * 0.5;
    ringHeadOffset.add(shoeSide);
  }
  shoeGeo.dispose();

  // 3. Optional Center Gooseneck Smartphone Clamp (Structure Knob)
  const phoneMountY = L.ringCenterRelY - rRingInner * 0.05;
  if (hasPhoneMount) {
    const gooseBaseY = L.ringCenterRelY - rIn + 0.006 * S;
    const gooseGeo = makeTaperedTube([
      [0, gooseBaseY - 0.012 * S, -0.004 * S],
      [0, gooseBaseY + (phoneMountY - gooseBaseY) * 0.36, -0.016 * S],
      [0, gooseBaseY + (phoneMountY - gooseBaseY) * 0.72, -0.010 * S],
      [0, phoneMountY - 0.018 * S, -0.006 * S]
    ], 0.0075 * S, lodSeg(16, 10), lodSeg(10, 6), { capEnds: true });
    ringHeadOffset.add(markNamedPart(makeMesh('phone_gooseneck', gooseGeo, matRubber)));
    gooseGeo.dispose();

    const clampBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.088 * S, 0.014 * S, 0.005 * S, 1, smoothVal));
    const clampBack = markNamedPart(makeMesh('phone_clamp_back', clampBackGeo, matBody));
    clampBack.position.set(0, phoneMountY, -0.002 * S);
    ringHeadOffset.add(clampBack);
    clampBackGeo.dispose();

    const ballNutGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
    const ballNut = makeMesh('phone_ball_nut', ballNutGeo, matAccent);
    ballNut.position.set(0, phoneMountY - 0.014 * S, -0.012 * S);
    ringHeadOffset.add(ballNut);
    ballNutGeo.dispose();

    const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.014 * S, 0.026 * S, 0.004 * S, 1, 2.4));
    const padGeo = makeRoundedBox(0.032 * S, 0.006 * S, 0.020 * S, 0.002 * S, 1, 2.0);
    for (const [jTag, sy] of [['top', 1], ['bot', -1]]) {
      const jaw = makeMesh(`phone_jaw_${jTag}`, jawGeo, matBody);
      jaw.position.set(0, phoneMountY + sy * 0.044 * S, 0.007 * S);
      ringHeadOffset.add(jaw);

      const pad = makeMesh(`phone_pad_${jTag}`, padGeo, matRubber);
      pad.position.set(0, phoneMountY + sy * 0.036 * S, 0.008 * S);
      ringHeadOffset.add(pad);
    }
    jawGeo.dispose();
    padGeo.dispose();
  }

  // 4. Strongly-Bound Sockets & Analytical Colliders
  addSocket('slot_1', ringHeadOffset, [0, phoneMountY, 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', ringHeadOffset, [0, L.ringCenterRelY + rOut + 0.013 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(standGroup, {
    name: 'col_tripod_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(ringHeadOffset, {
    name: 'col_ring_head',
    type: 'box',
    parentNode: ringHeadOffset,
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