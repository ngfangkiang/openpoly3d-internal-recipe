// Asset: juggling_bowling_pins | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Stylized circus juggling bowling pins cluster with color-blocked neck stripes, medallions, and optional marquee stage plinth.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'juggling_bowling_pins',
  name: 'Juggling Bowling Pins',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_prop', 'minigame_target', 'customizable_colorway'],
  sceneTags: ['circus', 'carnival', 'juggling', 'bowling', 'pins', 'minigame', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the center hero juggling pin for small balancing props or status VFX',
    slot_1: 'Grip neck anchor of juggling pin 1 for hand pickup or trail VFX',
    slot_2: 'Grip neck anchor of juggling pin 2 for hand pickup or trail VFX',
    slot_3: 'Grip neck anchor of juggling pin 3 for hand pickup or trail VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_carnival',
      options: ['classic_carnival', 'neon_arcade', 'vintage_maple']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pinHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.54,
      step: 0.02
    },
    pinCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 3,
      max: 5,
      step: 1
    },
    hasDisplayStand: {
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
      min: 0.7,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Carnival Trio',
      values: { colorway: 'classic_carnival', accentColor: '', pinHeight: 0.42, pinCount: 3, hasDisplayStand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Floor Practice Trio',
      values: { colorway: 'vintage_maple', accentColor: '', pinHeight: 0.36, pinCount: 3, hasDisplayStand: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Five-Pin Showcase',
      values: { colorway: 'classic_carnival', accentColor: '', pinHeight: 0.50, pinCount: 5, hasDisplayStand: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Neon Arcade Stage',
      values: { colorway: 'neon_arcade', accentColor: '#00E5FF', pinHeight: 0.44, pinCount: 4, hasDisplayStand: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Vintage Quartet',
      values: { colorway: 'vintage_maple', accentColor: '#FF9E2C', pinHeight: 0.54, pinCount: 4, hasDisplayStand: false, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'circus_juggling_balls',
    'carnival_ring_toss_stand',
    'striped_circus_pedestal',
    'arcade_prize_ticket_booth'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_carnival', 'neon_arcade', 'vintage_maple'], 'classic_carnival');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pinHeight = clamp(options.pinHeight, 0.34, 0.54, 0.42);
  const pinCount = clampInt(options.pinCount, 3, 5, 3);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, pinHeight, pinCount, hasDisplayStand, nightMode, scale: scaleVal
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
    classic_carnival: {
      pinBody: '#FFF6E5',
      stripeA: '#C93B4B',
      stripeB: '#2F6FD6',
      stripeC: '#E6A82E',
      standDrum: '#A82838',
      velvet: '#2A3F6E',
      brass: '#D4A24C',
      rubber: '#343A44',
      bulb: '#FF9E2C'
    },
    neon_arcade: {
      pinBody: '#F0F5FA',
      stripeA: '#FF3B6B',
      stripeB: '#00C8E8',
      stripeC: '#7C4DFF',
      standDrum: '#262C3D',
      velvet: '#3B2358',
      brass: '#C2CEDB',
      rubber: '#222630',
      bulb: '#00E5FF'
    },
    vintage_maple: {
      pinBody: '#E5C392',
      stripeA: '#8E2A32',
      stripeB: '#2E6F40',
      stripeC: '#C87A28',
      standDrum: '#6E4726',
      velvet: '#5C2228',
      brass: '#C99642',
      rubber: '#3C322A',
      bulb: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_carnival;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const pinH = pinHeight * S;
  const rBelly = pinH * 0.172;
  const rBase = rBelly * 0.52;
  const rNeck = rBelly * 0.34;
  const rHead = rBelly * 0.50;
  const rBall = rBelly * 0.42;
  const spacing = rBelly * 2.55 + 0.025 * S;
  const standH = hasDisplayStand ? 0.092 * S : 0.0;
  const pinBaseY = hasDisplayStand ? standH + 0.004 * S : 0.0;

  let pinCoords = [];
  let ballCoords = [];
  if (pinCount === 3) {
    pinCoords = [
      { x: 0, z: -spacing * 0.48, yaw: 0.0 },
      { x: -spacing * 0.58, z: spacing * 0.42, yaw: 0.36 },
      { x: spacing * 0.58, z: spacing * 0.42, yaw: -0.34 }
    ];
    ballCoords = hasDisplayStand
      ? [{ x: 0, z: spacing * 0.68 }]
      : [{ x: 0, z: spacing * 0.72 }, { x: spacing * 0.78, z: -spacing * 0.32 }];
  } else if (pinCount === 4) {
    pinCoords = [
      { x: 0, z: -spacing * 0.64, yaw: 0.0 },
      { x: -spacing * 0.68, z: 0, yaw: 0.45 },
      { x: spacing * 0.68, z: 0, yaw: -0.45 },
      { x: 0, z: spacing * 0.64, yaw: 0.08 }
    ];
    ballCoords = hasDisplayStand
      ? [{ x: spacing * 0.62, z: spacing * 0.62 }]
      : [{ x: spacing * 0.64, z: spacing * 0.64 }, { x: -spacing * 0.64, z: spacing * 0.64 }];
  } else {
    const rRing = spacing * 0.72;
    pinCoords = [
      { x: 0, z: 0, yaw: 0.0 },
      { x: -rRing, z: -rRing, yaw: 0.52 },
      { x: rRing, z: -rRing, yaw: -0.52 },
      { x: -rRing, z: rRing, yaw: 0.32 },
      { x: rRing, z: rRing, yaw: -0.32 }
    ];
    ballCoords = hasDisplayStand
      ? [{ x: 0, z: spacing * 0.84 }]
      : [{ x: 0, z: spacing * 0.86 }, { x: spacing * 0.86, z: 0 }];
  }

  let rClusterOuter = 0;
  for (const p of pinCoords) {
    rClusterOuter = Math.max(rClusterOuter, Math.hypot(p.x, p.z) + rBelly);
  }
  for (const b of ballCoords) {
    rClusterOuter = Math.max(rClusterOuter, Math.hypot(b.x, b.z) + rBall);
  }
  const rStandTop = rClusterOuter + 0.058 * S;
  const rStandBase = rStandTop + 0.030 * S;
  const rBulb = 0.0135 * S;

  const L = strictLayout({
    S, pinH, rBelly, rBase, rNeck, rHead, rBall, spacing,
    standH, pinBaseY, rClusterOuter, rStandTop, rStandBase, rBulb,
    pinCount, hasDisplayStand
  });

  const matPinBody = makeMat('mat_pin_body', 'primary_surface', {
    color: pal.pinBody, roughness: 0.24, metalness: 0.04,
    clearcoat: 0.45, clearcoatRoughness: 0.14,
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
  });
  const matStripeA = makeMat('mat_pin_stripe_a', 'secondary_trim', {
    color: pal.stripeA, roughness: 0.20, metalness: 0.06, clearcoat: 0.35, clearcoatRoughness: 0.16
  });
  const matStripeB = makeMat('mat_pin_stripe_b', 'secondary_trim', {
    color: pal.stripeB, roughness: 0.20, metalness: 0.06, clearcoat: 0.35, clearcoatRoughness: 0.16
  });
  const matStripeC = makeMat('mat_pin_stripe_c', 'secondary_trim', {
    color: pal.stripeC, roughness: 0.20, metalness: 0.06, clearcoat: 0.35, clearcoatRoughness: 0.16
  });
  const matStandDrum = makeMat('mat_stand_drum', 'wood_natural', {
    color: pal.standDrum, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'wood'
  });
  const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_pin_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_pin_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matBulb = makeMat('mat_pin_bulb', 'emissive_core', {
    color: bulbHex, roughness: 0.12, metalness: 0.10,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.18,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_carnival;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_pin_body) matByName.mat_pin_body.color.set(p.pinBody);
    if (matByName.mat_pin_stripe_a) matByName.mat_pin_stripe_a.color.set(p.stripeA);
    if (matByName.mat_pin_stripe_b) matByName.mat_pin_stripe_b.color.set(p.stripeB);
    if (matByName.mat_pin_stripe_c) matByName.mat_pin_stripe_c.color.set(p.stripeC);
    if (matByName.mat_stand_drum) matByName.mat_stand_drum.color.set(p.standDrum);
    if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
    if (matByName.mat_pin_brass) matByName.mat_pin_brass.color.set(p.brass);
    if (matByName.mat_pin_rubber) matByName.mat_pin_rubber.color.set(p.rubber);
    if (matByName.mat_pin_bulb) {
      matByName.mat_pin_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_pin_bulb, bHex, 0.18);
      setNightEmissive(matByName.mat_pin_bulb, bHex, 1.45);
    }
  });

  const stripeMats = [matStripeA, matStripeB, matStripeC];

  const matStarEmblem = makeCanvasDecal('mat_pin_star_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOut = w * 0.44;
    ctx2d.fillStyle = '#2A3F6E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOut, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = w * 0.055;
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5C445';
    ctx2d.beginPath();
    for (let i = 0; i < 10; i++) {
      const ang = (i * Math.PI) / 5 - Math.PI / 2;
      const rad = i % 2 === 0 ? w * 0.30 : w * 0.13;
      const sx = cx + Math.cos(ang) * rad;
      const sy = cy + Math.sin(ang) * rad;
      if (i === 0) ctx2d.moveTo(sx, sy);
      else ctx2d.lineTo(sx, sy);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.25 });

  // ---- Primary: Sculpted Juggling Bowling Pins ----
  const pinProfile = [
    [0, 0],
    [L.rBase * 0.90, 0],
    [L.rBase, L.pinH * 0.018],
    [L.rBelly * 0.68, L.pinH * 0.10],
    [L.rBelly * 0.92, L.pinH * 0.22],
    [L.rBelly, L.pinH * 0.34],
    [L.rBelly * 0.94, L.pinH * 0.44],
    [L.rBelly * 0.72, L.pinH * 0.54],
    [L.rBelly * 0.45, L.pinH * 0.625],
    [L.rNeck, L.pinH * 0.705],
    [L.rNeck * 1.12, L.pinH * 0.78],
    [L.rHead * 0.95, L.pinH * 0.855],
    [L.rHead, L.pinH * 0.91],
    [L.rHead * 0.80, L.pinH * 0.965],
    [L.rHead * 0.42, L.pinH * 0.992],
    [0, L.pinH]
  ];
  const radialSeg = lodSeg(22, 14);
  const pinBodyGeo = makeLatheProfile(pinProfile, radialSeg);
  const bumperGeo = new THREE.TorusGeometry(L.rBase + 0.0025 * S, 0.0065 * S, 8, lodSeg(18, 12));
  const ferruleGeo = new THREE.TorusGeometry(L.rBelly * 0.47 + 0.0025 * S, 0.0045 * S, 8, lodSeg(18, 12));
  const stripeLowGeo = new THREE.TorusGeometry(L.rNeck * 1.10 + 0.002 * S, 0.0072 * S, 8, lodSeg(18, 12));
  const stripeHighGeo = new THREE.TorusGeometry(L.rNeck * 1.06 + 0.002 * S, 0.0072 * S, 8, lodSeg(18, 12));
  const crownCapGeo = makeLatheProfile([
    [0, 0],
    [L.rHead * 0.46, 0],
    [L.rHead * 0.42, 0.008 * S],
    [L.rHead * 0.20, 0.014 * S],
    [0, 0.016 * S]
  ], lodSeg(14, 10));

  pinCoords.forEach((coord, idx) => {
    const pinNum = idx + 1;
    const sMat = stripeMats[idx % stripeMats.length];
    const pinGroup = new THREE.Group();
    pinGroup.name = `juggling_pin_${pinNum}_group`;
    pinGroup.position.set(coord.x, L.pinBaseY, coord.z);
    pinGroup.rotation.y = coord.yaw;
    animGroup.add(pinGroup);

    const bodyMesh = markNamedPart(makeMesh(`juggling_pin_${pinNum}`, pinBodyGeo, matPinBody));
    pinGroup.add(bodyMesh);

    const bumper = makeMesh(`pin_bumper_${pinNum}`, bumperGeo, matRubber);
    bumper.rotation.x = Math.PI / 2;
    bumper.position.set(0, 0.007 * S, 0);
    pinGroup.add(bumper);

    const ferrule = makeMesh(`pin_ferrule_${pinNum}`, ferruleGeo, matBrass);
    ferrule.rotation.x = Math.PI / 2;
    ferrule.position.set(0, L.pinH * 0.618, 0);
    pinGroup.add(ferrule);

    const stripeLow = makeMesh(`pin_stripe_low_${pinNum}`, stripeLowGeo, sMat);
    stripeLow.rotation.x = Math.PI / 2;
    stripeLow.position.set(0, L.pinH * 0.672, 0);
    pinGroup.add(stripeLow);

    const stripeHigh = makeMesh(`pin_stripe_high_${pinNum}`, stripeHighGeo, sMat);
    stripeHigh.rotation.x = Math.PI / 2;
    stripeHigh.position.set(0, L.pinH * 0.742, 0);
    pinGroup.add(stripeHigh);

    const crownCap = makeMesh(`pin_crown_cap_${pinNum}`, crownCapGeo, sMat);
    crownCap.position.set(0, L.pinH - 0.008 * S, 0);
    pinGroup.add(crownCap);

    mountSurfaceDecal(`pin_emblem_${pinNum}`, bodyMesh, matStarEmblem, [L.rBelly * 0.84, L.rBelly * 0.84], {
      face: '+z',
      shape: 'circle',
      offsetUV: [0, -L.pinH * 0.16],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: pinGroup
    });

    addSocket(`slot_${pinNum}`, pinGroup, [0, L.pinH * 0.705, 0], [0, 0, 0], {
      accepts: ['pickup', 'prop_small', 'vfx_status']
    });
  });

  pinBodyGeo.dispose();
  bumperGeo.dispose();
  ferruleGeo.dispose();
  stripeLowGeo.dispose();
  stripeHighGeo.dispose();
  crownCapGeo.dispose();

  // ---- Secondary: Accent Circus Juggling Balls ----
  const ballGeo = makeSmoothBlob(L.rBall, { wSeg: 14, hSeg: 10, amp: 0.015, freq: 2.0, seed: 11 });
  const ballBandGeo = new THREE.TorusGeometry(L.rBall + 0.0015 * S, 0.0038 * S, 8, 16);
  ballCoords.forEach((bc, bIdx) => {
    const bNum = bIdx + 1;
    const bMat = stripeMats[(bIdx + 1) % stripeMats.length];
    const ballMesh = markNamedPart(makeMesh(`juggling_ball_${bNum}`, ballGeo, bMat));
    ballMesh.position.set(bc.x, L.pinBaseY + L.rBall - 0.002 * S, bc.z);
    animGroup.add(ballMesh);

    const bandMesh = makeMesh(`juggling_ball_band_${bNum}`, ballBandGeo, matBrass);
    bandMesh.position.copy(ballMesh.position);
    bandMesh.rotation.set(0.45 * bNum, 0.6 * bNum, 0.3);
    animGroup.add(bandMesh);
  });
  ballGeo.dispose();
  ballBandGeo.dispose();

  // ---- Secondary & Tertiary: Circus Stage Display Plinth (Optional Structure) ----
  if (L.hasDisplayStand) {
    const plinthSeg = lodSeg(28, 18);
    const basePlinthGeo = makeLatheProfile([
      [0, 0],
      [L.rStandBase, 0],
      [L.rStandBase, 0.014 * S],
      [L.rStandTop + 0.018 * S, 0.026 * S],
      [0, 0.026 * S]
    ], plinthSeg);
    const basePlinth = markNamedPart(makeMesh('stand_base_moulding', basePlinthGeo, matBrass));
    animGroup.add(basePlinth);
    basePlinthGeo.dispose();

    const drumGeo = makeLatheProfile([
      [0, 0.020 * S],
      [L.rStandTop + 0.015 * S, 0.020 * S],
      [L.rStandTop + 0.008 * S, L.standH * 0.56],
      [L.rStandTop + 0.014 * S, L.standH],
      [0, L.standH]
    ], plinthSeg);
    const drumMesh = markNamedPart(makeMesh('stand_circus_drum', drumGeo, matStandDrum));
    animGroup.add(drumMesh);
    drumGeo.dispose();

    const velvetGeo = makeLatheProfile([
      [0, L.standH - 0.004 * S],
      [L.rStandTop - 0.004 * S, L.standH - 0.004 * S],
      [L.rStandTop - 0.006 * S, L.standH + 0.005 * S],
      [0, L.standH + 0.005 * S]
    ], plinthSeg);
    const velvetMesh = markNamedPart(makeMesh('stand_velvet_mat', velvetGeo, matVelvet));
    animGroup.add(velvetMesh);
    velvetGeo.dispose();

    const rimGeo = new THREE.TorusGeometry(L.rStandTop + 0.008 * S, 0.011 * S, 10, plinthSeg);
    const rimMesh = makeMesh('stand_brass_rim', rimGeo, matBrass);
    rimMesh.rotation.x = Math.PI / 2;
    rimMesh.position.set(0, L.standH + 0.002 * S, 0);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const ribCount = 8;
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.standH - 0.024 * S, 0.014 * S, 0.004 * S, 1, roleProfile.smoothness));
    const socketGeo = new THREE.CylinderGeometry(L.rBulb * 1.25, L.rBulb * 1.45, 0.010 * S, 10);
    const bulbGeo = new THREE.SphereGeometry(L.rBulb, 10, 8);

    for (let i = 0; i < ribCount; i++) {
      const ribAng = (i / ribCount) * Math.PI * 2 + Math.PI / ribCount;
      const rx = Math.sin(ribAng) * (L.rStandTop + 0.013 * S);
      const rz = Math.cos(ribAng) * (L.rStandTop + 0.013 * S);
      const rib = makeMesh(`stand_rib_${i + 1}`, ribGeo, matBrass);
      rib.position.set(rx, 0.022 * S + (L.standH - 0.024 * S) * 0.5, rz);
      rib.rotation.y = ribAng;
      animGroup.add(rib);

      const bulbAng = (i / ribCount) * Math.PI * 2;
      if (i === 0) continue; // Reserve front +Z center for the marquee nameplate
      const bx = Math.sin(bulbAng) * (L.rStandTop + 0.012 * S);
      const bz = Math.cos(bulbAng) * (L.rStandTop + 0.012 * S);
      const bSocket = makeMesh(`stand_bulb_socket_${i + 1}`, socketGeo, matBrass);
      bSocket.position.set(bx, L.standH * 0.58, bz);
      bSocket.rotation.set(Math.PI / 2, 0, -bulbAng);
      animGroup.add(bSocket);

      const bxOut = Math.sin(bulbAng) * (L.rStandTop + 0.020 * S);
      const bzOut = Math.cos(bulbAng) * (L.rStandTop + 0.020 * S);
      const bulb = makeMesh(`stand_marquee_bulb_${i + 1}`, bulbGeo, matBulb, false);
      bulb.position.set(bxOut, L.standH * 0.58, bzOut);
      animGroup.add(bulb);
    }
    ribGeo.dispose();
    socketGeo.dispose();
    bulbGeo.dispose();

    const plaqueW = Math.min(L.rStandTop * 0.62, 0.16 * S);
    const plaqueH = 0.044 * S;
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.014 * S, 0.004 * S, 1, 2.8));
    const plaqueMesh = markNamedPart(makeMesh('stand_front_plaque', plaqueGeo, matBrass));
    plaqueMesh.position.set(0, L.standH * 0.58, L.rStandTop + 0.015 * S);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2A1D12';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E5B852';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#FFF2CC';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BIG TOP', w * 0.5, h * 0.52, w - 32);
    }, { width: 256, height: 96, roughness: 0.30, metalness: 0.32 });
    mountSurfaceDecal('stand_plaque_text', plaqueMesh, matPlaqueDecal, [plaqueW * 0.86, plaqueH * 0.78], {
      face: '+z',
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });
  }

  // ---- Sockets & Colliders ----
  const heroPin = pinCoords[0];
  addSocket('top_stack', animGroup, [heroPin.x, L.pinBaseY + L.pinH, heroPin.z], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_juggling_pins_cluster',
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