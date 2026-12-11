// Asset: carabiner_climbing_clip | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'carabiner_climbing_clip',
  name: 'Carabiner Climbing Clip',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.30,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'articulated_gate', 'climbing_hardware', 'customizable_colorway'],
  sceneTags: ['climbing', 'carabiner', 'camping', 'outdoor', 'mountaineering', 'hardware', 'clip'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inner basket cavity for clipping climbing ropes, rings, or gear loops',
    slot_1: 'Lower belay basket anchor for attaching webbing slings or quickdraw dogbones',
    top_stack: 'Upper rope-bearing apex for hanging from anchor bolts or pitons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_crimson',
      options: ['alpine_crimson', 'glacier_cobalt', 'summit_gold', 'stealth_titanium']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hasLockingSleeve: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWebbingSling: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Alpine Screwgate Clip',
      values: { colorway: 'alpine_crimson', accentColor: '', hasLockingSleeve: true, hasWebbingSling: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Ultralight Sport Clip',
      values: { colorway: 'stealth_titanium', accentColor: '', hasLockingSleeve: false, hasWebbingSling: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Rescue HMS',
      values: { colorway: 'summit_gold', accentColor: '', hasLockingSleeve: true, hasWebbingSling: true, openAmount: 0.3, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Beacon Clip',
      values: { colorway: 'glacier_cobalt', accentColor: '#00E5FF', hasLockingSleeve: true, hasWebbingSling: false, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Quickdraw Sling Clip',
      values: { colorway: 'glacier_cobalt', accentColor: '#FF9E2C', hasLockingSleeve: false, hasWebbingSling: true, openAmount: 0.2, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'climbing_rope_coil',
    'belay_figure_eight',
    'mountaineering_ice_axe',
    'outdoor_camping_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_crimson', 'glacier_cobalt', 'summit_gold', 'stealth_titanium'], 'alpine_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hasLockingSleeve = options.hasLockingSleeve !== undefined ? Boolean(options.hasLockingSleeve) : true;
  const hasWebbingSling = options.hasWebbingSling !== undefined ? Boolean(options.hasWebbingSling) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, hasLockingSleeve, hasWebbingSling, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    alpine_crimson:   { frame: '#C93B4B', sleeve: '#3A414A', steel: '#B8C4D0', webbing: '#3B424D', rubber: '#262B33', indicator: '#FF9E2C', stitch: '#FF5E5B' },
    glacier_cobalt:   { frame: '#2F6FD6', sleeve: '#2E3540', steel: '#C2CDD8', webbing: '#33465C', rubber: '#232830', indicator: '#00E5FF', stitch: '#5CE1E6' },
    summit_gold:      { frame: '#D4A24C', sleeve: '#3E362E', steel: '#BCC7D1', webbing: '#4A3B2C', rubber: '#2A2520', indicator: '#FF3B6B', stitch: '#F2C14E' },
    stealth_titanium: { frame: '#525964', sleeve: '#2E333B', steel: '#A8B3BE', webbing: '#363B42', rubber: '#1F2329', indicator: '#3FB950', stitch: '#7EE787' }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_crimson;
  const indHex = resolveHex(accentColor, pal.indicator);

  const S = scaleVal;
  const totalH = 0.56 * S;
  const spineX = -0.118 * S;
  const hingeX = 0.092 * S;
  const hingeY = 0.132 * S;
  const noseX = 0.116 * S;
  const noseY = 0.422 * S;
  const rFrame = 0.031 * S;
  const rGate = 0.017 * S;
  const rSleeve = 0.029 * S;
  const rPin = 0.011 * S;
  const gateDx = noseX - hingeX;
  const gateDy = noseY - hingeY;
  const gateLen = Math.hypot(gateDx, gateDy);
  const gateTiltZ = -Math.atan2(gateDx, gateDy);

  const L = strictLayout({
    S, totalH, spineX, hingeX, hingeY, noseX, noseY,
    rFrame, rGate, rSleeve, rPin, gateLen, gateTiltZ,
    hasLockingSleeve, hasWebbingSling
  });

  const matFrame = makeMat('mat_carabiner_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matSteel = makeMat('mat_carabiner_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matSleeve = makeMat('mat_carabiner_sleeve', 'secondary_trim', {
    color: pal.sleeve, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matWebbing = makeMat('mat_carabiner_webbing', 'cloth_accent', {
    color: pal.webbing, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket'
  });
  const matRubber = makeMat('mat_carabiner_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matStitch = makeMat('mat_carabiner_stitch', 'cloth_accent', {
    color: pal.stitch, roughness: 0.78, metalness: 0.02
  });
  const matIndicator = makeMat('mat_carabiner_indicator', 'emissive_core', {
    color: indHex, roughness: 0.14, metalness: 0.12,
    emissive: indHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: indHex, dayEmissiveIntensity: 0.16,
    nightEmissive: indHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_crimson;
    const iHex = rHex(applied.accentColor, p.indicator);
    if (matByName.mat_carabiner_frame) matByName.mat_carabiner_frame.color.set(p.frame);
    if (matByName.mat_carabiner_steel) matByName.mat_carabiner_steel.color.set(p.steel);
    if (matByName.mat_carabiner_sleeve) matByName.mat_carabiner_sleeve.color.set(p.sleeve);
    if (matByName.mat_carabiner_webbing) matByName.mat_carabiner_webbing.color.set(p.webbing);
    if (matByName.mat_carabiner_rubber) matByName.mat_carabiner_rubber.color.set(p.rubber);
    if (matByName.mat_carabiner_stitch) matByName.mat_carabiner_stitch.color.set(p.stitch);
    if (matByName.mat_carabiner_indicator) {
      matByName.mat_carabiner_indicator.color.set(iHex);
      setDayEmissive(matByName.mat_carabiner_indicator, iHex, 0.16);
      setNightEmissive(matByName.mat_carabiner_indicator, iHex, 1.35);
    }
  });

  // Primary: Forged Asymmetric D-Frame
  const framePts = [
    [L.hingeX, L.hingeY, 0],
    [0.056 * S, 0.046 * S, 0],
    [-0.022 * S, 0.036 * S, 0],
    [-0.102 * S, 0.072 * S, 0],
    [L.spineX, 0.162 * S, 0],
    [L.spineX - 0.008 * S, 0.285 * S, 0],
    [L.spineX, 0.412 * S, 0],
    [-0.088 * S, 0.502 * S, 0],
    [0.015 * S, 0.528 * S, 0],
    [0.106 * S, 0.492 * S, 0],
    [L.noseX, L.noseY, 0]
  ];
  const frameRadii = [
    0.029 * S, 0.032 * S, 0.034 * S, 0.033 * S,
    0.033 * S, 0.034 * S, 0.033 * S, 0.034 * S,
    0.035 * S, 0.031 * S, 0.027 * S
  ];
  const frameGeo = bakeConvexEdgeHighlight(makeTaperedTube(framePts, frameRadii, 40, 12, {
    profile: 'd_trim', aspect: 1.24, normalHint: [0, 0, 1], capEnds: true
  }));
  const frameMesh = markNamedPart(makeMesh('carabiner_frame', frameGeo, matFrame));
  animGroup.add(frameMesh);
  frameGeo.dispose();

  // Secondary: Forged H-Beam Spine Flanges & Spec Badge Plates (front + back)
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.245 * S, 0.016 * S, 0.006 * S, 2, 2.4));
  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.185 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  let spineBadgeFront = null;
  let spineBadgeBack = null;
  for (const [tag, sz] of [['front', 1], ['back', -1]]) {
    const flange = makeMesh(`spine_flange_${tag}`, flangeGeo, matFrame);
    flange.position.set(L.spineX - 0.004 * S, 0.286 * S, sz * (L.rFrame * 1.02));
    animGroup.add(flange);

    const plate = makeMesh(`spine_badge_plate_${tag}`, badgePlateGeo, matSleeve);
    plate.position.set(L.spineX - 0.004 * S, 0.286 * S, sz * (L.rFrame * 1.02 + 0.010 * S));
    animGroup.add(plate);
    if (sz > 0) spineBadgeFront = plate;
    else spineBadgeBack = plate;
  }
  flangeGeo.dispose();
  badgePlateGeo.dispose();

  // Ergonomic Rubber Spine Thumb Grip + Tactile Ribs
  const thumbGripGeo = makeRoundedBox(0.024 * S, 0.145 * S, 0.056 * S, 0.008 * S, 2, 2.3);
  const thumbGrip = markNamedPart(makeMesh('spine_thumb_grip', thumbGripGeo, matRubber));
  thumbGrip.position.set(L.spineX - L.rFrame * 1.08, 0.285 * S, 0);
  animGroup.add(thumbGrip);
  thumbGripGeo.dispose();

  const gripRibGeo = makeRoundedBox(0.012 * S, 0.014 * S, 0.044 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const rib = makeMesh(`spine_grip_rib_${i + 1}`, gripRibGeo, matRubber);
    rib.position.set(L.spineX - L.rFrame * 1.38, (0.238 + i * 0.031) * S, 0);
    animGroup.add(rib);
  }
  gripRibGeo.dispose();

  // Upper Keylock Nose Shroud & Catch Insert
  const noseHoodPts = [
    [-0.028 * S, 0.036 * S],
    [0.028 * S, 0.036 * S],
    [0.024 * S, -0.026 * S],
    [0.006 * S, -0.044 * S],
    [-0.022 * S, -0.024 * S]
  ];
  const noseHoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(noseHoodPts, 0.054 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 2
  }));
  const noseHood = markNamedPart(makeMesh('nose_keylock_hood', noseHoodGeo, matFrame));
  noseHood.position.set(L.noseX, L.noseY + 0.006 * S, 0);
  animGroup.add(noseHood);
  noseHoodGeo.dispose();

  const noseCatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, 0.024 * S, 0.005 * S, 1, 2.5));
  const noseCatch = makeMesh('nose_hook_catch', noseCatchGeo, matSteel);
  noseCatch.position.set(L.noseX - 0.004 * S, L.noseY - 0.018 * S, 0);
  animGroup.add(noseCatch);
  noseCatchGeo.dispose();

  // Upper Rope-Wear Steel Saddle & Flat Bottom Resting Shoe
  const ropeGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.026 * S, 0.056 * S, 0.009 * S, 2, 2.4));
  const ropeGuard = makeMesh('top_rope_guard', ropeGuardGeo, matSteel);
  ropeGuard.position.set(0.014 * S, 0.542 * S, 0);
  ropeGuard.rotation.z = -0.06;
  animGroup.add(ropeGuard);
  ropeGuardGeo.dispose();

  const baseShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.028 * S, 0.068 * S, 0.009 * S, 2, 2.4));
  const baseShoe = markNamedPart(makeMesh('bottom_basket_shoe', baseShoeGeo, matSleeve));
  baseShoe.position.set(-0.022 * S, 0.016 * S, 0);
  animGroup.add(baseShoe);
  baseShoeGeo.dispose();

  // Lower Hinge Clevis Cheeks & Stainless Axle Pin
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.058 * S, 0.018 * S, 0.007 * S, 2, 2.4));
  for (const [tag, sz] of [['front', 1], ['back', -1]]) {
    const cheek = makeMesh(`hinge_clevis_${tag}`, clevisGeo, matFrame);
    cheek.position.set(L.hingeX, L.hingeY, sz * 0.026 * S);
    animGroup.add(cheek);
  }
  clevisGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.078 * S, 12);
  pinGeo.rotateX(Math.PI / 2);
  const hingePin = markNamedPart(makeMesh('hinge_axle_pin', pinGeo, matSteel));
  hingePin.position.set(L.hingeX, L.hingeY, 0);
  animGroup.add(hingePin);
  pinGeo.dispose();

  const pinCapGeo = new THREE.SphereGeometry(L.rPin * 1.15, 10, 6);
  pinCapGeo.scale(1, 1, 0.45);
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const cap = makeMesh(`hinge_pin_cap_${tag}`, pinCapGeo, matSteel);
    cap.position.set(L.hingeX, L.hingeY, sz * 0.039 * S);
    animGroup.add(cap);
  }
  pinCapGeo.dispose();

  // Articulated Spring-Gate Assembly (Zeroed Rest Pose)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.hingeX, L.hingeY, 0], {
    role: 'gate_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 38] },
    defaultOpenRatio: openAmount
  }));
  const gateOffset = makeOffsetGroup(leverPivot, 'gate_open_offset', { rot: [0, 0, openAmount * 0.56] });

  const gateAligned = makeGroup('gate_aligned_frame');
  gateAligned.rotation.z = L.gateTiltZ;
  gateOffset.add(gateAligned);

  const gateProfile = [
    [0, -0.012 * S],
    [L.rGate * 0.85, -0.012 * S],
    [L.rGate * 1.05, 0.018 * S],
    [L.rGate, L.gateLen * 0.22],
    [L.rGate * 0.94, L.gateLen * 0.82],
    [L.rGate * 1.06, L.gateLen * 0.92],
    [L.rGate * 0.78, L.gateLen + 0.008 * S],
    [0, L.gateLen + 0.008 * S]
  ];
  const gateShaftGeo = bakeConvexEdgeHighlight(makeLatheProfile(gateProfile, 14));
  const gateShaft = markNamedPart(makeMesh('gate_shaft', gateShaftGeo, matSteel));
  gateAligned.add(gateShaft);
  gateShaftGeo.dispose();

  const hingeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.044 * S, 0.032 * S, 0.007 * S, 1, 2.4));
  const hingeCollar = makeMesh('gate_hinge_collar', hingeCollarGeo, matSteel);
  hingeCollar.position.set(0, 0.016 * S, 0);
  gateAligned.add(hingeCollar);
  hingeCollarGeo.dispose();

  const noseSlotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.038 * S, 0.038 * S, 0.006 * S, 1, 2.5));
  const noseSlot = makeMesh('gate_nose_slot', noseSlotGeo, matSteel);
  noseSlot.position.set(0, L.gateLen - 0.014 * S, 0);
  gateAligned.add(noseSlot);
  noseSlotGeo.dispose();

  const indRingGeo = makeLatheProfile([
    [0, 0],
    [L.rGate * 1.18, 0],
    [L.rGate * 1.24, 0.006 * S],
    [L.rGate * 1.24, 0.022 * S],
    [L.rGate * 1.18, 0.028 * S],
    [0, 0.028 * S]
  ], 14);
  const indRing = markNamedPart(makeMesh('gate_safety_indicator', indRingGeo, matIndicator, false));
  indRing.position.set(0, L.gateLen * 0.78, 0);
  gateAligned.add(indRing);
  indRingGeo.dispose();

  if (L.hasLockingSleeve) {
    const sleeveH = L.gateLen * 0.44;
    const sleeveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -sleeveH * 0.5],
      [L.rSleeve * 0.86, -sleeveH * 0.5],
      [L.rSleeve, -sleeveH * 0.40],
      [L.rSleeve, sleeveH * 0.40],
      [L.rSleeve * 0.86, sleeveH * 0.5],
      [0, sleeveH * 0.5]
    ], 16));
    const sleeveMesh = markNamedPart(makeMesh('screwgate_barrel', sleeveGeo, matSleeve));
    sleeveMesh.position.set(0, L.gateLen * 0.48, 0);
    gateAligned.add(sleeveMesh);
    sleeveGeo.dispose();

    const knurlGeo = makeRoundedBox(0.008 * S, sleeveH * 0.76, 0.008 * S, 0.002 * S, 1, 2.6);
    for (let k = 0; k < 6; k++) {
      const ang = (k / 6) * Math.PI * 2;
      const knurl = makeMesh(`screwgate_rib_${k + 1}`, knurlGeo, matSleeve);
      knurl.position.set(Math.cos(ang) * (L.rSleeve - 0.001 * S), L.gateLen * 0.48, Math.sin(ang) * (L.rSleeve - 0.001 * S));
      knurl.rotation.y = -ang;
      gateAligned.add(knurl);
    }
    knurlGeo.dispose();

    const threadCollarGeo = makeLatheProfile([
      [0, 0],
      [L.rGate * 1.28, 0],
      [L.rGate * 1.32, 0.010 * S],
      [L.rGate * 1.32, 0.026 * S],
      [L.rGate * 1.22, 0.032 * S],
      [0, 0.032 * S]
    ], 14);
    const threadCollar = makeMesh('screwgate_thread_collar', threadCollarGeo, matFrame);
    threadCollar.position.set(0, L.gateLen * 0.17, 0);
    gateAligned.add(threadCollar);
    threadCollarGeo.dispose();
  } else {
    const grooveGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.018 * S, 0.026 * S, 0.004 * S, 1, 2.4));
    for (let g = 0; g < 3; g++) {
      const groove = makeMesh(`gate_thumb_groove_${g + 1}`, grooveGeo, matSleeve);
      groove.position.set(L.rGate * 0.85, L.gateLen * (0.38 + g * 0.13), 0);
      gateAligned.add(groove);
    }
    grooveGeo.dispose();
  }

  // Optional Quickdraw Webbing Sling & Rubber Keeper Boot
  if (L.hasWebbingSling) {
    const keeperGeo = makeRoundedBox(0.068 * S, 0.056 * S, 0.074 * S, 0.012 * S, 2, 2.3);
    const keeper = markNamedPart(makeMesh('sling_keeper_boot', keeperGeo, matRubber));
    keeper.position.set(-0.088 * S, 0.062 * S, 0);
    keeper.rotation.z = 0.52;
    animGroup.add(keeper);
    keeperGeo.dispose();

    const slingPts = [
      [-0.095 * S, 0.058 * S, 0],
      [-0.178 * S, 0.044 * S, -0.028 * S],
      [-0.258 * S, 0.028 * S, -0.056 * S],
      [-0.285 * S, 0.026 * S, -0.012 * S],
      [-0.242 * S, 0.032 * S, 0.042 * S],
      [-0.162 * S, 0.048 * S, 0.032 * S]
    ];
    const slingGeo = makeTaperedTube(slingPts, 0.024 * S, 28, 10, {
      profile: 'strap', aspect: 0.34, closed: true, normalHint: [0, 1, 0]
    });
    const slingMesh = markNamedPart(makeMesh('sling_webbing_loop', slingGeo, matWebbing));
    animGroup.add(slingMesh);
    slingGeo.dispose();

    const bartackGeo = makeRoundedBox(0.054 * S, 0.026 * S, 0.048 * S, 0.006 * S, 1, 2.4);
    const bartack = makeMesh('sling_bartack_patch', bartackGeo, matWebbing);
    bartack.position.set(-0.168 * S, 0.045 * S, 0.002 * S);
    bartack.rotation.z = 0.22;
    animGroup.add(bartack);
    bartackGeo.dispose();

    const stitchGeo = makeRoundedBox(0.036 * S, 0.008 * S, 0.052 * S, 0.002 * S, 1, 2.6);
    for (const [si, sy] of [[1, 0.006], [2, -0.006]]) {
      const st = makeMesh(`sling_stitch_${si}`, stitchGeo, matStitch);
      st.position.set(-0.168 * S, (0.045 + sy) * S, 0.002 * S);
      st.rotation.z = 0.22;
      animGroup.add(st);
    }
    stitchGeo.dispose();

    const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.018 * S, 0.012 * S, 0.003 * S, 1, 2.5));
    const tag = makeMesh('sling_gear_tag', tagGeo, matSteel);
    tag.position.set(-0.168 * S, 0.045 * S, 0.028 * S);
    tag.rotation.z = 0.22;
    animGroup.add(tag);
    tagGeo.dispose();
  }

  // Technical Laser-Etched Rating Decals (Front + Back Spine)
  const matSpecFront = makeCanvasDecal('mat_carabiner_spec_front', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8E2EC';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('24 kN', w * 0.5, h * 0.36, w - 28);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('CE 0120', w * 0.5, h * 0.72, w - 28);
  }, { width: 128, height: 256, roughness: 0.36, metalness: 0.32 });

  const matSpecBack = makeCanvasDecal('mat_carabiner_spec_back', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EN 12275', w * 0.5, h * 0.35, w - 28);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('UIAA', w * 0.5, h * 0.68, w - 28);
  }, { width: 128, height: 256, roughness: 0.36, metalness: 0.32 });

  mountSurfaceDecal('carabiner_spec_decal_front', spineBadgeFront, matSpecFront, [0.028 * S, 0.145 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('carabiner_spec_decal_back', spineBadgeBack, matSpecBack, [0.028 * S, 0.145 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, 0.28 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-0.022 * S, 0.095 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });
  addSocket('top_stack', animGroup, [0.015 * S, 0.558 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_carabiner_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(gateOffset, {
    name: 'col_carabiner_gate',
    type: 'box',
    parentNode: gateOffset,
    layer: 'mechanism'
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