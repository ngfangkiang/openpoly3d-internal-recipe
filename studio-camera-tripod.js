// Asset: studio_camera_tripod | Pack: creator_studio | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'studio_camera_tripod',
  name: 'Studio Camera Tripod',
  pack: 'creator_studio',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'adjustable_height',
    'camera_mount',
    'pan_tilt_head',
    'customizable_colorway'
  ],
  sceneTags: ['tripod', 'camera', 'creator_studio', 'photography', 'studio', 'rig', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Quick-release 1/4-20 camera and accessory mounting plate on top of the fluid pan-tilt head',
    slot_1: 'Counterweight hook beneath the telescoping center column for ballast sandbags or gear packs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carbon_pro',
      options: ['carbon_pro', 'anodized_silver', 'cinema_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tripodHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.38,
      min: 1.05,
      max: 1.65,
      step: 0.05
    },
    hasAccessoryArm: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    columnExtend: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro Carbon Studio Rig',
      values: { colorway: 'carbon_pro', accentColor: '', tripodHeight: 1.38, hasAccessoryArm: true, columnExtend: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Tripod',
      values: { colorway: 'anodized_silver', accentColor: '', tripodHeight: 1.05, hasAccessoryArm: false, columnExtend: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Cinema Production Rig',
      values: { colorway: 'cinema_crimson', accentColor: '', tripodHeight: 1.65, hasAccessoryArm: true, columnExtend: 0.9, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Studio Tally Active',
      values: { colorway: 'carbon_pro', accentColor: '#00E5FF', tripodHeight: 1.45, hasAccessoryArm: true, columnExtend: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal Anodized Stand',
      values: { colorway: 'anodized_silver', accentColor: '#FF9E2C', tripodHeight: 1.30, hasAccessoryArm: false, columnExtend: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'studio_softbox_light',
    'cinema_camera_rig',
    'boom_mic_stand',
    'creator_editing_desk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carbon_pro', 'anodized_silver', 'cinema_crimson'], 'carbon_pro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tripodHeight = clamp(options.tripodHeight, 1.05, 1.65, 1.38);
  const hasAccessoryArm = options.hasAccessoryArm !== undefined ? Boolean(options.hasAccessoryArm) : true;
  const columnExtend = clamp(options.columnExtend, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, tripodHeight, hasAccessoryArm, columnExtend, nightMode, scale: S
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
    carbon_pro:      { leg: '#2D323B', hub: '#3E4552', hardware: '#B8C4D0', rubber: '#1F232A', accent: '#E05A2B', glow: '#00E5FF' },
    anodized_silver: { leg: '#9DA7B4', hub: '#626C7A', hardware: '#D4DCE6', rubber: '#282C34', accent: '#2F6FD6', glow: '#FF9E2C' },
    cinema_crimson:  { leg: '#333842', hub: '#262A32', hardware: '#D4A24C', rubber: '#1C1F24', accent: '#C93B4B', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.carbon_pro;
  const accentHex = resolveHex(accentColor, pal.accent);
  const glowHex = resolveHex(accentColor, pal.glow);

  const headStackH = 0.195 * S;
  const apexY = Math.max(0.72 * S, tripodHeight * S - headStackH);
  const footRadius = (0.31 + (tripodHeight - 1.05) * 0.14) * S;
  const rApexHub = 0.056 * S;
  const rColumn = 0.0175 * S;
  const columnStroke = 0.26 * S;
  const columnLen = 0.44 * S;
  const colTopLocalY = 0.058 * S;
  const headBaseH = 0.056 * S;
  const headTiltLocalY = 0.094 * S;
  const plateTopLocalY = 0.048 * S;
  const spreaderY = apexY * 0.44;
  const rFootPad = 0.022 * S;
  const footH = 0.028 * S;

  const L = strictLayout({
    S,
    tripodHeight: tripodHeight * S,
    headStackH,
    apexY,
    footRadius,
    rApexHub,
    rColumn,
    columnStroke,
    columnLen,
    colTopLocalY,
    headBaseH,
    headTiltLocalY,
    plateTopLocalY,
    spreaderY,
    rFootPad,
    footH,
    hasAccessoryArm
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matLeg = makeMat('mat_tripod_leg', 'primary_surface', {
    color: pal.leg, roughness: 0.42, metalness: 0.28, hdrMetalness: 0.62,
    microKind: 'carbon_weave', weathering: 'subtle'
  });
  const matHub = makeMat('mat_tripod_hub', 'secondary_trim', {
    color: pal.hub, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.84,
    weathering: 'subtle'
  });
  const matHardware = makeMat('mat_tripod_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_tripod_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microKind: 'rubber'
  });
  const matAccent = makeMat('mat_tripod_accent', 'metal_hardware', {
    color: accentHex, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_tripod_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.62, depthWrite: false
  });
  const matGlow = makeMat('mat_tripod_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carbon_pro;
    const aHex = rHex(applied.accentColor, p.accent);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tripod_leg) matByName.mat_tripod_leg.color.set(p.leg);
    if (matByName.mat_tripod_hub) matByName.mat_tripod_hub.color.set(p.hub);
    if (matByName.mat_tripod_hardware) matByName.mat_tripod_hardware.color.set(p.hardware);
    if (matByName.mat_tripod_rubber) matByName.mat_tripod_rubber.color.set(p.rubber);
    if (matByName.mat_tripod_accent) matByName.mat_tripod_accent.color.set(aHex);
    if (matByName.mat_tripod_glow) {
      matByName.mat_tripod_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tripod_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_tripod_glow, gHex, 1.45);
    }
  });

  // 1. Central Apex Spider Hub
  const spiderPts = [];
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    const lobe = 0.5 + 0.5 * Math.cos(3 * (a - Math.PI / 6));
    const r = (0.044 + 0.022 * lobe) * S;
    spiderPts.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  const apexHubGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spiderPts, 0.052 * S, 0.008 * S, {
    axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const apexHub = markNamedPart(makeMesh('tripod_apex_spider', apexHubGeo, matHub));
  apexHub.position.set(0, L.apexY, 0);
  animGroup.add(apexHub);
  apexHubGeo.dispose();

  const colCollarGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.032 * S, 0.010 * S], [0.029 * S, 0.032 * S],
    [0.024 * S, 0.040 * S], [0, 0.040 * S]
  ], 16);
  const colCollar = markNamedPart(makeMesh('tripod_column_lock_collar', colCollarGeo, matRubber));
  colCollar.position.set(0, L.apexY + 0.022 * S, 0);
  animGroup.add(colCollar);
  colCollarGeo.dispose();

  const colAccentRingGeo = makeLatheProfile([
    [0, 0], [0.033 * S, 0], [0.033 * S, 0.008 * S], [0, 0.008 * S]
  ], 16);
  const colAccentRing = makeMesh('tripod_column_accent_ring', colAccentRingGeo, matAccent);
  colAccentRing.position.set(0, L.apexY + 0.024 * S, 0);
  animGroup.add(colAccentRing);
  colAccentRingGeo.dispose();

  const apexKnobGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.015 * S, 0.014 * S], [0.015 * S, 0.028 * S], [0.010 * S, 0.032 * S], [0, 0.032 * S]
  ], 12);
  const apexLockKnob = markNamedPart(makeMesh('tripod_column_lock_knob', apexKnobGeo, matHardware));
  apexLockKnob.rotation.z = -Math.PI * 0.5;
  apexLockKnob.position.set(0.036 * S, L.apexY + 0.010 * S, 0.026 * S);
  apexLockKnob.rotation.y = -0.55;
  animGroup.add(apexLockKnob);
  apexKnobGeo.dispose();

  // Spirit bubble level on apex front-left shoulder
  const bubbleBezelGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.013 * S, 0.009 * S], [0.010 * S, 0.011 * S], [0, 0.011 * S]
  ], 12);
  const bubbleBezel = makeMesh('tripod_apex_bubble_bezel', bubbleBezelGeo, matHardware);
  bubbleBezel.position.set(-0.020 * S, L.apexY + 0.026 * S, 0.034 * S);
  const bubbleCore = makeMesh('tripod_apex_bubble_glow', new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.005 * S, 10), matGlow, false);
  bubbleCore.position.set(-0.020 * S, L.apexY + 0.035 * S, 0.034 * S);
  const bubbleDome = makeMesh('tripod_apex_bubble_glass', new THREE.SphereGeometry(0.0092 * S, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.5), matGlass, false);
  bubbleDome.position.set(-0.020 * S, L.apexY + 0.036 * S, 0.034 * S);
  animGroup.add(bubbleBezel, bubbleCore, bubbleDome);
  bubbleBezelGeo.dispose();

  // Front spec badge on apex hub
  const frontBadgePlate = makeMesh('tripod_apex_badge_plate', makeRoundedBox(0.044 * S, 0.024 * S, 0.010 * S, 0.003 * S, 1, smoothVal), matHub);
  frontBadgePlate.position.set(0, L.apexY, 0.048 * S);
  animGroup.add(frontBadgePlate);

  const matApexDecal = makeCanvasDecal('mat_tripod_apex_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OP3D PRO', w * 0.5, h * 0.38, w - 20);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('CARBON 300', w * 0.5, h * 0.72, w - 20);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25, transparent: false });
  mountSurfaceDecal('tripod_apex_badge_decal', frontBadgePlate, matApexDecal, [0.038 * S, 0.019 * S], {
    face: '+z', surfaceOffset: 0.0025 * S, parent: animGroup
  });

  // 2. Three Telescoping Carbon-Fiber Legs (120-deg: Front-Left +60, Front-Right -60, Rear 180)
  const legAnglesDeg = [
    { id: 'fl', deg: 60 },
    { id: 'fr', deg: -60 },
    { id: 'rear', deg: 180 }
  ];

  const twistCollarGeo = makeLatheProfile([
    [0, -0.022 * S], [0.019 * S, -0.022 * S], [0.022 * S, -0.014 * S],
    [0.022 * S, 0.014 * S], [0.019 * S, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const twistRingGeo = makeLatheProfile([
    [0, -0.004 * S], [0.0228 * S, -0.004 * S], [0.0228 * S, 0.004 * S], [0, 0.004 * S]
  ], 12);
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFootPad, 0], [L.rFootPad * 1.04, L.footH * 0.32],
    [L.rFootPad * 0.78, L.footH * 0.75], [0.0125 * S, L.footH], [0, L.footH]
  ], 14);
  const footFerruleGeo = makeLatheProfile([
    [0, 0], [0.0145 * S, 0], [0.0135 * S, 0.018 * S], [0, 0.018 * S]
  ], 12);
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.044 * S, 0.042 * S, 0.006 * S, 1, smoothVal));
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.024 * S, 0.016 * S, 0.004 * S, 1, smoothVal));
  const boltGeo = makeLatheProfile([[0, -0.021 * S], [0.008 * S, -0.021 * S], [0.008 * S, 0.021 * S], [0, 0.021 * S]], 8);

  const upAxisVec = new THREE.Vector3(0, 1, 0);
  const legMidPoints = [];
  let frUpperAnchor = [0, 0, 0];

  for (let i = 0; i < legAnglesDeg.length; i++) {
    const { id, deg } = legAnglesDeg[i];
    const rad = (deg * Math.PI) / 180;
    const dx = Math.sin(rad);
    const dz = Math.cos(rad);

    const pTop = [dx * L.rApexHub, L.apexY - 0.006 * S, dz * L.rApexHub];
    const pBot = [dx * L.footRadius, L.footH * 0.78, dz * L.footRadius];
    const vTop = new THREE.Vector3(pTop[0], pTop[1], pTop[2]);
    const vBot = new THREE.Vector3(pBot[0], pBot[1], pBot[2]);
    const vDir = new THREE.Vector3().subVectors(vBot, vTop).normalize();
    const qAlign = new THREE.Quaternion().setFromUnitVectors(upAxisVec, vDir);

    const pJ1 = vTop.clone().lerp(vBot, 0.38);
    const pJ2 = vTop.clone().lerp(vBot, 0.72);
    const pMidSpread = vTop.clone().lerp(vBot, 0.54);
    legMidPoints.push({ id, pos: [pMidSpread.x, pMidSpread.y, pMidSpread.z], qAlign });
    if (id === 'fr') {
      const pClamp = vTop.clone().lerp(vBot, 0.24);
      frUpperAnchor = [pClamp.x, pClamp.y, pClamp.z];
    }

    // Clevis yoke + leg-angle latch + pivot bolt
    const clevis = markNamedPart(makeMesh(`tripod_clevis_${id}`, clevisGeo, matHub));
    clevis.position.set(dx * (L.rApexHub - 0.004 * S), L.apexY - 0.004 * S, dz * (L.rApexHub - 0.004 * S));
    clevis.rotation.y = rad;
    animGroup.add(clevis);

    const latch = makeMesh(`tripod_angle_latch_${id}`, latchGeo, matAccent);
    latch.position.set(dx * (L.rApexHub + 0.019 * S), L.apexY + 0.012 * S, dz * (L.rApexHub + 0.019 * S));
    latch.rotation.y = rad;
    animGroup.add(latch);

    const bolt = makeMesh(`tripod_clevis_bolt_${id}`, boltGeo, matHardware);
    bolt.position.set(dx * L.rApexHub, L.apexY - 0.006 * S, dz * L.rApexHub);
    bolt.rotation.y = rad;
    bolt.rotation.z = Math.PI * 0.5;
    animGroup.add(bolt);

    // 3 telescoping leg tubes
    makeStrutBetween(`tripod_leg_${id}_upper`, pTop, [pJ1.x, pJ1.y, pJ1.z], [0.0175 * S, 0.0168 * S], matLeg, {
      parent: animGroup, embedA: 0.012 * S, embedB: 0.018 * S, radialSeg: 12
    });
    makeStrutBetween(`tripod_leg_${id}_mid`, [pJ1.x, pJ1.y, pJ1.z], [pJ2.x, pJ2.y, pJ2.z], [0.0142 * S, 0.0136 * S], matLeg, {
      parent: animGroup, embedA: 0.018 * S, embedB: 0.018 * S, radialSeg: 10
    });
    makeStrutBetween(`tripod_leg_${id}_lower`, [pJ2.x, pJ2.y, pJ2.z], pBot, [0.0110 * S, 0.0104 * S], matLeg, {
      parent: animGroup, embedA: 0.018 * S, embedB: 0.016 * S, radialSeg: 10
    });

    // Asymmetric foam grip warmer on front-left upper leg
    if (id === 'fl') {
      const pGripA = vTop.clone().lerp(vBot, 0.08);
      const pGripB = vTop.clone().lerp(vBot, 0.30);
      makeStrutBetween('tripod_leg_fl_foam_grip', [pGripA.x, pGripA.y, pGripA.z], [pGripB.x, pGripB.y, pGripB.z], 0.0215 * S, matRubber, {
        parent: animGroup, embed: 0.004 * S, radialSeg: 12
      });
    }

    // Twist-lock collars + accent rings
    for (const [jIdx, pJ, sc] of [[1, pJ1, 1.0], [2, pJ2, 0.84]]) {
      const collar = markNamedPart(makeMesh(`tripod_twist_lock_${id}_${jIdx}`, twistCollarGeo, matRubber));
      collar.position.copy(pJ);
      collar.quaternion.copy(qAlign);
      collar.scale.set(sc, 1.0, sc);
      animGroup.add(collar);

      const ring = makeMesh(`tripod_twist_ring_${id}_${jIdx}`, twistRingGeo, matAccent);
      ring.position.copy(pJ).addScaledVector(vDir, -0.016 * S);
      ring.quaternion.copy(qAlign);
      ring.scale.set(sc, 1.0, sc);
      animGroup.add(ring);
    }

    // Rubber ball foot planted flush on y = 0
    const foot = markNamedPart(makeMesh(`tripod_foot_${id}`, footGeo, matRubber));
    foot.position.set(dx * L.footRadius, 0, dz * L.footRadius);
    const ferrule = makeMesh(`tripod_foot_ferrule_${id}`, footFerruleGeo, matHardware);
    ferrule.position.set(dx * L.footRadius, L.footH * 0.85, dz * L.footRadius);
    animGroup.add(foot, ferrule);
  }
  twistCollarGeo.dispose();
  twistRingGeo.dispose();
  footGeo.dispose();
  footFerruleGeo.dispose();
  clevisGeo.dispose();
  latchGeo.dispose();
  boltGeo.dispose();

  // 3. Telescoping Center Column (prismatic_slide) + Counterweight Hook
  const columnPivot = markNamedPart(mountPivotAtLocal('column_slide_pivot', animGroup, [0, L.apexY, 0], {
    role: 'column_lift',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.columnStroke] },
    defaultOpenRatio: columnExtend
  }));
  const columnOffset = makeOffsetGroup(columnPivot, 'column_slide_offset', {
    pos: [0, columnExtend * L.columnStroke, 0]
  });

  const colTubeGeo = makeLatheProfile([
    [0, -L.columnLen + L.colTopLocalY],
    [L.rColumn, -L.columnLen + L.colTopLocalY],
    [L.rColumn, L.colTopLocalY],
    [0, L.colTopLocalY]
  ], 14);
  const colTube = markNamedPart(makeMesh('tripod_center_column', colTubeGeo, matLeg));
  columnOffset.add(colTube);
  colTubeGeo.dispose();

  const colBotY = -L.columnLen + L.colTopLocalY;
  const colEndCapGeo = makeLatheProfile([
    [0, -0.022 * S], [0.021 * S, -0.022 * S], [0.022 * S, -0.008 * S], [0.019 * S, 0.006 * S], [0, 0.006 * S]
  ], 12);
  const colEndCap = makeMesh('tripod_column_bottom_cap', colEndCapGeo, matRubber);
  colEndCap.position.set(0, colBotY, 0);
  columnOffset.add(colEndCap);
  colEndCapGeo.dispose();

  const hookGeo = makeTaperedTube([
    [0, colBotY - 0.016 * S, 0],
    [0, colBotY - 0.044 * S, 0],
    [0.016 * S, colBotY - 0.062 * S, 0],
    [0.022 * S, colBotY - 0.050 * S, 0],
    [0.012 * S, colBotY - 0.036 * S, 0]
  ], 0.0042 * S, 14, 8);
  const hookMesh = markNamedPart(makeMesh('tripod_counterweight_hook', hookGeo, matHardware));
  columnOffset.add(hookMesh);
  hookGeo.dispose();

  const colPlatformGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.038 * S, 0.010 * S], [0.035 * S, 0.016 * S], [0, 0.016 * S]
  ], 16);
  const colPlatform = makeMesh('tripod_column_platform', colPlatformGeo, matHub);
  colPlatform.position.set(0, L.colTopLocalY - 0.004 * S, 0);
  columnOffset.add(colPlatform);
  colPlatformGeo.dispose();

  // 4. 2-Axis Fluid Pan-Tilt Head (head_pan_pivot -> head_tilt_pivot)
  const headPanPivot = markNamedPart(mountPivotAtLocal('head_pan_pivot', columnOffset, [0, L.colTopLocalY + 0.012 * S, 0], {
    role: 'head_pan',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const headBaseGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.038 * S, 0.012 * S], [0.034 * S, 0.046 * S],
    [0.032 * S, L.headBaseH], [0, L.headBaseH]
  ], 16);
  const headBase = markNamedPart(makeMesh('tripod_head_pan_base', headBaseGeo, matHub));
  headPanPivot.add(headBase);
  headBaseGeo.dispose();

  const panScaleRingGeo = makeLatheProfile([
    [0, 0], [0.0392 * S, 0], [0.0392 * S, 0.010 * S], [0, 0.010 * S]
  ], 16);
  const panScaleRing = makeMesh('tripod_head_pan_ring', panScaleRingGeo, matAccent);
  panScaleRing.position.set(0, 0.008 * S, 0);
  headPanPivot.add(panScaleRing);
  panScaleRingGeo.dispose();

  // Pan drag knob (+X)
  const dragKnobGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.017 * S, 0.012 * S], [0.017 * S, 0.026 * S], [0.012 * S, 0.030 * S], [0, 0.030 * S]
  ], 12);
  const panDragKnob = makeMesh('tripod_head_pan_knob', dragKnobGeo, matRubber);
  panDragKnob.rotation.z = -Math.PI * 0.5;
  panDragKnob.position.set(0.034 * S, 0.030 * S, 0.010 * S);
  headPanPivot.add(panDragKnob);

  // Twin U-shaped fluid-head yoke cheeks
  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.072 * S, 0.056 * S, 0.005 * S, 1, smoothVal));
  for (const sgn of [-1, 1]) {
    const cheek = makeMesh(`tripod_head_yoke_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matHub);
    cheek.position.set(sgn * 0.036 * S, L.headBaseH + 0.026 * S, 0);
    headPanPivot.add(cheek);
  }
  cheekGeo.dispose();

  // Tilt tension dial (-X) & tilt lock knob (+X)
  const tiltDialGeo = makeLatheProfile([
    [0, 0], [0.025 * S, 0], [0.027 * S, 0.010 * S], [0.024 * S, 0.020 * S], [0, 0.020 * S]
  ], 14);
  const tiltDial = markNamedPart(makeMesh('tripod_head_tilt_dial', tiltDialGeo, matAccent));
  tiltDial.rotation.z = Math.PI * 0.5;
  tiltDial.position.set(-0.044 * S, L.headTiltLocalY, 0);
  headPanPivot.add(tiltDial);
  tiltDialGeo.dispose();

  const tiltLockKnob = makeMesh('tripod_head_tilt_lock', dragKnobGeo, matHardware);
  tiltLockKnob.rotation.z = -Math.PI * 0.5;
  tiltLockKnob.position.set(0.044 * S, L.headTiltLocalY, 0);
  headPanPivot.add(tiltLockKnob);
  dragKnobGeo.dispose();

  // Rear telemetry badge on head base (-Z for back_34 detail)
  const rearHeadPlate = makeMesh('tripod_head_rear_plate', makeRoundedBox(0.042 * S, 0.026 * S, 0.008 * S, 0.002 * S, 1, smoothVal), matHub);
  rearHeadPlate.position.set(0, 0.034 * S, -0.034 * S);
  headPanPivot.add(rearHeadPlate);

  const matRearScale = makeCanvasDecal('mat_tripod_rear_scale', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8FD3F4';
    ctx2d.lineWidth = 3;
    for (let t = 0; t <= 8; t++) {
      const tx = 18 + (t / 8) * (w - 36);
      const th = t % 2 === 0 ? 22 : 12;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, h - 10);
      ctx2d.lineTo(tx, h - 10 - th);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FLUID 360', w * 0.5, h * 0.30, w - 16);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.20, transparent: false });
  mountSurfaceDecal('tripod_head_rear_decal', rearHeadPlate, matRearScale, [0.036 * S, 0.020 * S], {
    face: '-z', surfaceOffset: 0.0025 * S, parent: headPanPivot
  });

  // Tilt pivot + offset
  const headTiltPivot = markNamedPart(mountPivotAtLocal('head_tilt_pivot', headPanPivot, [0, L.headTiltLocalY, 0], {
    role: 'head_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 85] },
    defaultOpenRatio: 0
  }));
  const headTiltOffset = makeOffsetGroup(headTiltPivot, 'head_tilt_offset', {
    rot: [-0.08 - columnExtend * 0.14, 0, 0]
  });

  const drumGeo = makeLatheProfile([
    [0, -0.032 * S], [0.026 * S, -0.032 * S], [0.028 * S, -0.024 * S],
    [0.028 * S, 0.024 * S], [0.026 * S, 0.032 * S], [0, 0.032 * S]
  ], 14);
  const drumMesh = markNamedPart(makeMesh('tripod_head_tilt_drum', drumGeo, matHub));
  drumMesh.rotation.z = Math.PI * 0.5;
  headTiltOffset.add(drumMesh);
  drumGeo.dispose();

  const qrClampGeo = makeRecessedPanel(0.088 * S, 0.022 * S, 0.096 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' });
  const qrClamp = markNamedPart(makeMesh('tripod_qr_clamp', qrClampGeo, matHub));
  qrClamp.position.set(0, 0.029 * S, 0);
  headTiltOffset.add(qrClamp);
  qrClampGeo.dispose();

  const qrPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.014 * S, 0.084 * S, 0.004 * S, 1, smoothVal));
  const qrPlate = markNamedPart(makeMesh('tripod_qr_plate', qrPlateGeo, matHardware));
  qrPlate.position.set(0, 0.041 * S, 0);
  headTiltOffset.add(qrPlate);
  qrPlateGeo.dispose();

  for (const sx of [-1, 1]) {
    const gripStrip = makeMesh(`tripod_qr_rubber_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.014 * S, 0.004 * S, 0.068 * S, 0.0015 * S, 1, 2.8), matRubber);
    gripStrip.position.set(sx * 0.020 * S, 0.0485 * S, 0);
    headTiltOffset.add(gripStrip);
  }

  const studGeo = makeLatheProfile([[0, 0], [0.0055 * S, 0], [0.0055 * S, 0.012 * S], [0.0038 * S, 0.014 * S], [0, 0.014 * S]], 10);
  const mountStud = makeMesh('tripod_mount_screw', studGeo, matHardware);
  mountStud.position.set(0, 0.047 * S, 0.006 * S);
  headTiltOffset.add(mountStud);
  studGeo.dispose();

  const qrLever = makeMesh('tripod_qr_release_lever', bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.012 * S, 0.042 * S, 0.003 * S, 1, smoothVal)), matAccent);
  qrLever.position.set(0.048 * S, 0.032 * S, -0.012 * S);
  qrLever.rotation.y = 0.28;
  headTiltOffset.add(qrLever);

  // Ergonomic Pan Handle angled rearward-downward (-Z, +X)
  const panBarGeo = makeTaperedTube([
    [0.030 * S, 0.004 * S, -0.018 * S],
    [0.048 * S, -0.026 * S, -0.105 * S],
    [0.062 * S, -0.072 * S, -0.220 * S],
    [0.068 * S, -0.102 * S, -0.295 * S]
  ], [0.0085 * S, 0.0080 * S, 0.0075 * S, 0.0075 * S], 14, 10);
  const panBar = markNamedPart(makeMesh('tripod_pan_handle_bar', panBarGeo, matHardware));
  headTiltOffset.add(panBar);
  panBarGeo.dispose();

  const panGripGeo = makeTaperedTube([
    [0.059 * S, -0.064 * S, -0.200 * S],
    [0.066 * S, -0.094 * S, -0.275 * S],
    [0.070 * S, -0.112 * S, -0.325 * S]
  ], [0.0125 * S, 0.0145 * S, 0.0135 * S], 10, 12);
  const panGrip = markNamedPart(makeMesh('tripod_pan_handle_grip', panGripGeo, matRubber));
  headTiltOffset.add(panGrip);
  panGripGeo.dispose();

  // 5. Optional Structure Knob: Mid-Level Spreader Brace + Side Magic Arm & Studio Tally LED Panel
  if (hasAccessoryArm) {
    // Mid-level spreader center hub + 3 bracing struts
    const spreadHubGeo = makeLatheProfile([
      [0, -0.020 * S], [0.028 * S, -0.020 * S], [0.030 * S, -0.010 * S],
      [0.030 * S, 0.010 * S], [0.028 * S, 0.020 * S], [0, 0.020 * S]
    ], 14);
    const spreadHub = markNamedPart(makeMesh('tripod_spreader_hub', spreadHubGeo, matHub));
    spreadHub.position.set(0, L.spreaderY, 0);
    animGroup.add(spreadHub);
    spreadHubGeo.dispose();

    const spreadRing = makeMesh('tripod_spreader_ring', makeLatheProfile([[0, -0.005 * S], [0.0315 * S, -0.005 * S], [0.0315 * S, 0.005 * S], [0, 0.005 * S]], 14), matAccent);
    spreadRing.position.set(0, L.spreaderY, 0);
    animGroup.add(spreadRing);

    const spreadCollarGeo = makeLatheProfile([
      [0, -0.014 * S], [0.019 * S, -0.014 * S], [0.019 * S, 0.014 * S], [0, 0.014 * S]
    ], 10);
    for (let i = 0; i < legMidPoints.length; i++) {
      const m = legMidPoints[i];
      const spCol = makeMesh(`tripod_spreader_collar_${m.id}`, spreadCollarGeo, matHub);
      spCol.position.set(m.pos[0], m.pos[1], m.pos[2]);
      spCol.quaternion.copy(m.qAlign);
      animGroup.add(spCol);

      makeStrutBetween(`tripod_spreader_strut_${m.id}`, [0, L.spreaderY, 0], m.pos, [0.009 * S, 0.008 * S], matHub, {
        parent: animGroup, embedA: 0.016 * S, embedB: 0.012 * S, radialSeg: 8
      });
    }
    spreadCollarGeo.dispose();

    // Articulated side magic arm + compact studio LED tally/fill panel on front-right upper leg
    const clampPos = frUpperAnchor;
    const elbowPos = [clampPos[0] - 0.11 * S, clampPos[1] + 0.06 * S, clampPos[2] + 0.05 * S];
    const lightPos = [elbowPos[0] - 0.05 * S, elbowPos[1] + 0.14 * S, elbowPos[2] + 0.04 * S];

    const superClamp = markNamedPart(makeMesh('tripod_magic_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.042 * S, 0.044 * S, 0.006 * S, 1, smoothVal)), matHub));
    superClamp.position.set(clampPos[0], clampPos[1], clampPos[2]);
    animGroup.add(superClamp);

    makeStrutBetween('tripod_magic_arm_low', clampPos, elbowPos, 0.0075 * S, matHardware, {
      parent: animGroup, embed: 0.012 * S, radialSeg: 8
    });
    makeStrutBetween('tripod_magic_arm_up', elbowPos, lightPos, 0.0070 * S, matHardware, {
      parent: animGroup, embed: 0.012 * S, radialSeg: 8
    });

    const rosetteKnob = makeMesh('tripod_magic_arm_knob', makeLatheProfile([[0, -0.012 * S], [0.016 * S, -0.012 * S], [0.018 * S, 0], [0.016 * S, 0.012 * S], [0, 0.012 * S]], 12), matAccent);
    rosetteKnob.position.set(elbowPos[0], elbowPos[1], elbowPos[2]);
    rosetteKnob.rotation.x = Math.PI * 0.5;
    animGroup.add(rosetteKnob);

    const ledHousing = markNamedPart(makeMesh('tripod_tally_led_housing', makeRecessedPanel(0.115 * S, 0.078 * S, 0.028 * S, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' }), matHub));
    ledHousing.position.set(lightPos[0], lightPos[1] + 0.036 * S, lightPos[2]);
    ledHousing.rotation.y = -0.32;
    animGroup.add(ledHousing);

    const ledEmitter = makeMesh('tripod_tally_led_core', makeRoundedBox(0.092 * S, 0.056 * S, 0.006 * S, 0.002 * S, 1, 2.6), matGlow, false);
    ledEmitter.position.set(0, 0, 0.006 * S);
    const ledDiffuser = makeMesh('tripod_tally_led_diffuser', makeRoundedBox(0.095 * S, 0.058 * S, 0.004 * S, 0.002 * S, 1, 2.6), matGlass, false);
    ledDiffuser.position.set(0, 0, 0.012 * S);
    const ledRearDial = makeMesh('tripod_tally_led_dial', makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.008 * S], [0, 0.008 * S]], 10), matAccent);
    ledRearDial.rotation.x = -Math.PI * 0.5;
    ledRearDial.position.set(0.024 * S, -0.010 * S, -0.014 * S);
    const ledBattery = makeMesh('tripod_tally_led_battery', makeRoundedBox(0.044 * S, 0.046 * S, 0.014 * S, 0.004 * S, 1, smoothVal), matRubber);
    ledBattery.position.set(-0.020 * S, 0, -0.018 * S);
    ledHousing.add(ledEmitter, ledDiffuser, ledRearDial, ledBattery);
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', headTiltOffset, [0, L.plateTopLocalY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_1', columnOffset, [0, colBotY - 0.056 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_tripod_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(headTiltOffset, {
    name: 'col_tripod_head',
    type: 'box',
    parentNode: headTiltOffset,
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